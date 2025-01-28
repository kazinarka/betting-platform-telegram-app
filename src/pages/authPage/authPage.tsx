import { type ChangeEvent, useEffect, useState } from 'react';
import { createKeypairNew, createKeypairFromPrivateKey } from '@/sdk';
import { useNavigate } from 'react-router-dom';
import { Typography } from '@/shared/ui/typography';
import { Form } from '@/shared/ui/form';
import { Input } from '@/shared/ui/input';
import { Button } from '@/shared/ui/button';
import { Card } from '@/shared/ui/card';
import { Page } from '@/components/Page';
import { bs58 } from '@coral-xyz/anchor/dist/cjs/utils/bytes';
import { useWallet } from '@/contexts/WalletContext';
import { web3 } from '@coral-xyz/anchor';
import { Routes } from '@/navigation/const';

import './AuthPage.scss';

export const AuthPage = () => {
	const { setWallet, provider, client } = useWallet();

	const [privateKey, setPrivateKey] = useState<string>('');
	const [publicKey, setPublicKey] = useState<string>('');
	const [referral, setReferral] = useState<string>('');
	const navigate = useNavigate();

	useEffect(() => {
		// @TODO: ADD private key validation
		if (privateKey) {
			try {
				const keypair = createKeypairFromPrivateKey(privateKey);

				setPublicKey(keypair.publicKey.toString());
				setWallet('https://api.devnet.solana.com', keypair);
			} catch {
				setPublicKey('');
			}
		} else {
			setPublicKey('');
		}
	}, [privateKey]);

	const skip = () => {
		navigate(Routes.HOME);
	};

	const create = () => {
		const keypair = createKeypairNew();

		setPrivateKey(bs58.encode(keypair.secretKey).toString());
		setPublicKey(keypair.publicKey.toString());
	};

	const confirmRegistration = async () => {
		try {
			if (client == null || provider == null) {
				throw new Error('Client is not initialized');
			}

			const [user] = await client.pda.user(provider.wallet.publicKey);
			const userData = await client.fetchUser(user);

			// console.log(userData)

			if (userData == null) {
				const { tx } = await client.registrateUser({
					referral: referral === '' ? undefined : new web3.PublicKey(referral)
				});

				const hash = await provider.sendAndConfirm(tx);
				console.log(hash);
			}

			navigate(Routes.HOME);
		} catch (error) {
			console.error('Error confirming user registration:', error);
		}
	};

	return (
		<Page hasBackButton={false} hasNavBar={false}>
			<div className="auth-page">
				<div className="auth-page__header">
					<Typography variant="p">Connect your wallet</Typography>
					<Typography variant="h1">Registration</Typography>
					<div className="auth-page__button-wrapper">
						<Button className="auth-page__button" fullWidth theme="primary" onClick={create}>Create new wallet</Button>
					</div>
				</div>
				<Card strategy='max-height'>
					<div className="auth-page__card-inner">
						<Form className="auth-page__form" onSubmit={() => void 0}>
							<Input
								name="privateKey"
								label="Your Wallet Private Key"
								placeholder="Type or paste"
								value={privateKey}
								onChange={(e: ChangeEvent<HTMLInputElement>) => {
									setPrivateKey(e.currentTarget.value);
								}}
							/>
							<Input
								name="publicKey"
								label="Your Wallet Public Key"
								placeholder="Type or paste"
								value={publicKey}
								onChange={() => void 0}
							/>
							<Input
								name="idThree"
								label="Referral Address (optional)"
								placeholder="Type or paste"
								value={referral}
								onChange={(e: ChangeEvent<HTMLInputElement>) => {
									setReferral(e.currentTarget.value);
								}}
							/>
						</Form>
						<div className="auth-page__notes">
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
						<div className="auth-page__actions">
							<Button
								fullWidth
								theme="primary"
								onClick={confirmRegistration}
							>
								Save and start
							</Button>
							<Button
								fullWidth
								theme="secondary"
								onClick={skip}
							>
								Skip for now
							</Button>
						</div>
					</div>
				</Card>
			</div>
		</Page>
	);
};
