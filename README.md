# Web3 MLM Platform Upgrade & Integration

This project is a complete overhaul and upgrade of a live Web3 Multi-Level Marketing (MLM) platform. The primary goal was to fix critical bugs in the smart contract's business logic, modernize the frontend's tech stack, and ensure the entire system is robust, testable, and ready for audit.

---

## The Challenge

The existing platform was facing several critical issues:
- **Incorrect Business Logic:** The live Solidity smart contract had flawed commission distribution rules that did not match the client's business plan.
- **Broken Frontend:** The Next.js frontend was built on outdated and deprecated libraries (`@reown/appkit`), causing the wallet connection and data fetching to fail completely.
- **No Testing Environment:** There was no local setup for testing, making it impossible to safely verify changes before deployment.

---

## My Solution & Key Contributions

I was responsible for the end-to-end rescue and upgrade of the entire dApp.

### Backend (Smart Contracts)
- **Logic Upgrade:** Re-wrote the core distribution functions in Solidity to implement a new, complex 5-way commission split for level upgrades.
- **Bug Fixes:** Corrected the auto-upgrade mechanism to properly handle funds for users who reached the maximum level (Level 12).
- **Development Environment:** Built a complete local blockchain environment from scratch using **Hardhat**, integrated directly into the Next.js project for a seamless workflow.
- **Automated Testing:** Wrote a comprehensive test suite with **Ethers.js** and **Chai**. The tests cover all critical financial logic, including registration splits and the complex 5-way upgrade distribution, ensuring 100% accuracy.
- **Deployment:** Wrote robust deployment scripts and successfully deployed the final, corrected smart contract to the Sepolia testnet.

### Frontend (Next.js)
- **Wallet Connection Overhaul:** Replaced the entire broken wallet connection system with a modern, reliable solution using **Web3Modal** and **Wagmi v1**.
- **State Management:** Re-architected all the data-fetching and state management logic. Replaced old providers with new, efficient ones using Wagmi hooks (`useAccount`, `useContractRead`) and **TanStack Query**.
- **UI Integration:** Connected the frontend components to display the new, multi-faceted income streams (Personal Partner Bonus, Generation Reward, etc.) from the upgraded smart contract.
- **Styling & Config Fixes:** Resolved numerous configuration issues related to Tailwind CSS, PostCSS, and TypeScript (`tsconfig.json`) to get the application running smoothly.

---

  ## Tech Stack

- **Blockchain:** Solidity, Hardhat, Ethers.js
- **Frontend:** Next.js, React, TypeScript
- **Wallet Connection:** Web3Modal, Wagmi, Viem
- **Styling:** Tailwind CSS
- **Testing:** Chai, Mocha

---

## Project Structure

- **/contracts:** Contains all the Solidity smart contracts.
- **/test:** Contains the Hardhat automated tests for the smart contract.
- **/scripts:** Contains the deployment script.
- **/src:** Contains the Next.js frontend application.
