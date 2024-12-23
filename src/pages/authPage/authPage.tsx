import { Typography } from "@/shared/ui/typography";
import "./style.scss";
import { Form } from "@/shared/ui/form";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { useNavigate } from "react-router-dom";
import { Page } from "@/components/Page";
import {createKeypairNew, createKeypairFromPrivateKey} from "@/sdk";
import {useEffect, useState} from "react";
import { bs58 } from '@coral-xyz/anchor/dist/cjs/utils/bytes';
import { useWallet } from "@/contexts/WalletContext";
import { web3 } from "@coral-xyz/anchor";

export const AuthPage = () => {
    const { setWallet, provider, client } = useWallet();
    const [privateKey, setPrivateKey] = useState<string>("");
    const [publicKey, setPublicKey] = useState<string>("");
    const [referral, setReferral] = useState<string>("");
    const navigate = useNavigate();

    useEffect(() => {
        if (privateKey) {
            try {
                const keypair = createKeypairFromPrivateKey(privateKey);
                setPublicKey(keypair.publicKey.toString());
            } catch {
                setPublicKey("");
            }
            const keypair = createKeypairFromPrivateKey(privateKey);
            setWallet('https://api.devnet.solana.com', keypair)
        } else {
            setPublicKey("");
        }
    }, [privateKey]);

    const skip = () => {
        navigate("/home")
    }

    const create = () => {
        const keypair = createKeypairNew()
        setPrivateKey(bs58.encode(keypair.secretKey).toString());
        setPublicKey(keypair.publicKey.toString());
    }

    const confirmRegistration = async () => {
        try {
            const [user] = await client.pda.user(provider.wallet.publicKey);
            const userData = await client.fetchUser(user)
            console.log(userData)
            if (userData == null) {
                const {tx} = await client.registrateUser({
                    referral: referral == "" ? undefined : new web3.PublicKey(referral)
                })

                const hash = await provider.sendAndConfirm(tx)
                console.log(hash)
            }

            navigate("/home")
        } catch (error) {
            console.error("Error confirming user registration:", error);
        }
    }

    return (
        <Page back={false} navBar={false}>
            <div className="authPage">  
                <div className="authPage-header">
                    <Typography variant="p">Connect your wallet</Typography>
                    <Typography variant="h1">Registration</Typography>
                </div>
                <div className="authPage__topBtn">
                    <Button onClick={create} theme="primary" >Create new wallet</Button>
                </div>
                <Card variant="full">
                    <Form onSubmit={() => {}}>
                        <Input
                          name="privateKey"
                          label="Your Wallet Private Key"
                          value={privateKey}
                          onChange={(e) => setPrivateKey(e.target.value)}
                        />
                        <Input
                          name="publicKey"
                          label="Your Wallet Public Key"
                          value={publicKey}
                          onChange={() => {}}
                        />
                        <Input
                          name="idThree"
                          label="Referral Address (optional)"
                          value={referral}
                          onChange={(e) => setReferral(e.target.value)}
                        />
                    </Form>
                    <div className="typography-wrapper">
                        <Typography variant="p">
                            Wallet should have a balance of SOL. Please,
                            {/* eslint-disable-next-line react/no-unescaped-entities */}
                            use "Your wallet address" to send SOL on it.
                        </Typography>
                        <Typography variant="p">
                            Copy and store Your wallet private key in a
                            safe place. You can use it in any other Solana
                            services later.
                        </Typography>
                    </div>
                    <div className="authPage__btns">
                        <Button onClick={confirmRegistration} theme="primary">Save and start</Button>
                        <Button onClick={skip} theme="primary">Skip for now</Button>
                    </div>
                </Card>
            </div>
        </Page>
    )
}
