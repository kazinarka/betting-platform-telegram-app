import { bs58 } from '@coral-xyz/anchor/dist/cjs/utils/bytes';
// @ts-ignore
import * as Anchor from "@coral-xyz/anchor";
import { BetAndWinClient as Client } from "./client";
import { Metaplex } from "@metaplex-foundation/js";

// Create Solana Keypair from private key
export function createKeypairFromPrivateKey(privateKeyString: string): Anchor.web3.Keypair {
    return Anchor.web3.Keypair.fromSecretKey(new Uint8Array(bs58.decode(privateKeyString)));
}

// Create Solana new Keypair
export function createKeypairNew(): Anchor.web3.Keypair {
    return Anchor.web3.Keypair.generate();
}

// Create Provider
export function createProvider(rpc: string, keypair: Anchor.web3.Keypair): Anchor.AnchorProvider {
    const opts = Anchor.AnchorProvider.defaultOptions()
    return new Anchor.AnchorProvider(
        new Anchor.web3.Connection(rpc, opts),
        new Anchor.Wallet(keypair),
        opts,
    )
}

// fetch token symbol
export async function getTokenSymbol(rpc: string, token?: string): Promise<any> {
    if (token) {
        const connection = new Anchor.web3.Connection(rpc);
        const metaplex = Metaplex.make(connection);

        const mintAddress = new Anchor.web3.PublicKey(token);

        const data = await metaplex.nfts().findByMint({ mintAddress: mintAddress });

        return data.symbol
    }
    return 'SOL'
}

// Initialize client
export function initClient(provider: Anchor.AnchorProvider, keypair: Anchor.web3.Keypair): Client {
    return new Client({
        // @ts-ignore
        program: new Anchor.Program(Client.IDL, Client.programId, provider),
        wallet: keypair,
    })
}

export * from './client'
export * from './generated'
