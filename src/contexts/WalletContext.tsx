import { createContext, useContext, useState, ReactNode } from 'react';
import { type BetAndWinClient, createProvider, initClient } from '@/sdk'; // Adjust import as needed
import type { AnchorProvider, web3 } from '@coral-xyz/anchor';

interface WalletContextType {
  provider: AnchorProvider | null;
  client: BetAndWinClient | null;
  setWallet: (wallet: web3.Keypair) => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider = ({ children }: { children: ReactNode }) => {
	const PROVIDER_URL = import.meta.env.VITE_WALLET_PROVIDER_URL;

  const [provider, setProvider] = useState<AnchorProvider | null>(null);
  const [client, setClient] = useState<BetAndWinClient | null>(null);

  const setWallet = (wallet: web3.Keypair) => {
    const newProvider = createProvider(PROVIDER_URL, wallet);
    const newClient = initClient(newProvider, wallet);

    setProvider(newProvider);
    setClient(newClient);
  };

  return (
    <WalletContext.Provider value={{ provider, client, setWallet }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = (): WalletContextType => {
  const context = useContext(WalletContext);

  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }

  return context;
};
