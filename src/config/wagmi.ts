// src/config/wagmi.ts
import { defaultWagmiConfig } from '@web3modal/wagmi/react';
import { bsc, bscTestnet, opBNB, opBNBTestnet, sepolia } from 'wagmi/chains';

export const projectId = process.env.NEXT_PUBLIC_PROJECT_ID!;
if (!projectId) {
  throw new Error('NEXT_PUBLIC_PROJECT_ID is not set in .env file');
}

const metadata = {
  name: 'Global Crypto Alliance',
  description: 'Your gateway to decentralized finance',
  url: 'https://web3modal.com',
  icons: ['https://avatars.githubusercontent.com/u/37784886']
};

export const chains = [bsc, bscTestnet, opBNB, opBNBTestnet, sepolia];
export const wagmiConfig = defaultWagmiConfig({ chains, projectId, metadata });
