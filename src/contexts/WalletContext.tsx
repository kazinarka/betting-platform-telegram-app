import { createContext, useContext, useState, ReactNode } from "react";
import { createProvider, initClient } from "@/sdk"; // Adjust import as needed

interface WalletContextType {
  provider: any | null;
  client: any | null;
  setWallet: (providerUrl: string, wallet: any) => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider = ({ children }: { children: ReactNode }) => {
  const [provider, setProvider] = useState<any | null>(null);
  const [client, setClient] = useState<any | null>(null);

  const setWallet = (providerUrl: string, wallet: any) => {
    const newProvider = createProvider(providerUrl, wallet);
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
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
};
