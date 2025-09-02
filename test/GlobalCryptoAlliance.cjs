const { loadFixture } = require("@nomicfoundation/hardhat-toolbox/network-helpers");
const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("GlobalCryptoAlliance", function () {
  
  async function deployGlobalCryptoAllianceFixture() {
    const [owner, feeReceiver, user1, ...accounts] = await ethers.getSigners();
    const GCAFactory = await ethers.getContractFactory("GlobalCryptoAlliance");
    const gca = await GCAFactory.deploy(feeReceiver.address);

    const LEVEL_PRICES = [];
    for (let i = 0; i < 12; i++) {
        LEVEL_PRICES.push(await gca.LEVEL_PRICES(i));
    }
    const LEVEL_PERCENT = 10;

    await gca.connect(owner).register("0x0000000000000000000000000000000000000000", { value: LEVEL_PRICES[0] + (LEVEL_PRICES[0] * BigInt(LEVEL_PERCENT)) / 100n });

    return { gca, owner, feeReceiver, user1, accounts, LEVEL_PRICES, LEVEL_PERCENT };
  }

  describe("Registration", function () {
    it("Should correctly distribute registration fee for a Level 1 sponsor (50/50 split)", async function () {
      const { gca, owner, user1, accounts, LEVEL_PRICES, LEVEL_PERCENT } = await loadFixture(deployGlobalCryptoAllianceFixture);
      const regPrice = LEVEL_PRICES[0];
      const fees = (regPrice * BigInt(LEVEL_PERCENT)) / 100n;
      
      await gca.connect(user1).register(owner.address, { value: regPrice + fees });
      const balanceBefore = await ethers.provider.getBalance(user1.address);
      await gca.connect(accounts[0]).register(user1.address, { value: regPrice + fees });

      const expectedIncome = (regPrice * 50n) / 100n;
      const balanceAfter = await ethers.provider.getBalance(user1.address);
      expect(balanceAfter).to.be.closeTo(balanceBefore + expectedIncome, ethers.parseEther("0.001"));

      const userInfo1 = await gca.userInfo(user1.address);
      expect(userInfo1.autoUpgradeFunds).to.equal((regPrice * 50n) / 100n);
    });
  });

  describe("Upgrade Logic", function () {
    it("Should correctly distribute upgrade fees with the new 5-way split", async function () {
      const { gca, owner, accounts, LEVEL_PRICES, LEVEL_PERCENT } = await loadFixture(deployGlobalCryptoAllianceFixture);
      const quReferrer = accounts[0], qualifiedUpline = accounts[1], sponsor = accounts[2], upgradingUser = accounts[3], genUpline1 = accounts[4], genUpline2 = accounts[5]; 
      const regPrice = LEVEL_PRICES[0], fees = (regPrice * BigInt(LEVEL_PERCENT)) / 100n;

      await gca.connect(quReferrer).register(owner.address, { value: regPrice + fees });
      await gca.connect(qualifiedUpline).register(quReferrer.address, { value: regPrice + fees });
      await gca.connect(sponsor).register(qualifiedUpline.address, { value: regPrice + fees });
      await gca.connect(upgradingUser).register(sponsor.address, { value: regPrice + fees });

      for (let i = 1; i < 4; i++) await gca.connect(qualifiedUpline).upgrade(1, { value: LEVEL_PRICES[i] + (LEVEL_PRICES[i] * BigInt(LEVEL_PERCENT)) / 100n });
      for (let i = 0; i < 6; i++) await gca.connect(accounts[10 + i]).register(qualifiedUpline.address, { value: regPrice + fees });

      const quReferrerBalBefore = await ethers.provider.getBalance(quReferrer.address);
      const qualifiedUplineBalBefore = await ethers.provider.getBalance(qualifiedUpline.address);
      const sponsorBalBefore = await ethers.provider.getBalance(sponsor.address);
      
      // --- YEH GALTI THI, AB THEEK KAR DI HAI ---
      // Hum auto-upgrade fund ka balance pehle se hi record kar lenge
      const quInfoBefore = await gca.userInfo(qualifiedUpline.address);
      const autoUpgradeFundsBefore = quInfoBefore.autoUpgradeFunds;
      
      const upgradePriceL2 = LEVEL_PRICES[1];
      await gca.connect(upgradingUser).upgrade(1, { value: upgradePriceL2 + (upgradePriceL2 * BigInt(LEVEL_PERCENT)) / 100n });

      expect(await ethers.provider.getBalance(sponsor.address)).to.be.closeTo(sponsorBalBefore + (upgradePriceL2 * 20n) / 100n, ethers.parseEther("0.001"));
      
      const generationRewardForQU = ((upgradePriceL2 * 30n) / 100n) / 11n;
      expect(await ethers.provider.getBalance(qualifiedUpline.address)).to.be.closeTo(qualifiedUplineBalBefore + (upgradePriceL2 * 20n) / 100n + generationRewardForQU, ethers.parseEther("0.001"));
      
      const quInfoAfter = await gca.userInfo(qualifiedUpline.address);
      const expectedQUAutoUpgrade = (upgradePriceL2 * 20n) / 100n;
      expect(quInfoAfter.autoUpgradeFunds).to.equal(autoUpgradeFundsBefore + expectedQUAutoUpgrade);

      expect(await ethers.provider.getBalance(quReferrer.address)).to.be.closeTo(quReferrerBalBefore + (upgradePriceL2 * 10n) / 100n, ethers.parseEther("0.001"));
      
      console.log("✅ All tests passed successfully!");
    });
  });
});
