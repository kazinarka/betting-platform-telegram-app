import { web3 } from '@coral-xyz/anchor';
import { type ChangeEvent, useEffect, useState } from 'react';
import { useWallet } from '@/contexts/WalletContext';
import { Modal } from '@/components/Modal';
import { Page } from '@/components/Page';
import { Typography } from '@/shared/ui/typography';
import { Card } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Form } from '@/shared/ui/form';
import { Box } from '@/shared/ui/box';
import { CopyButton } from '@/features/CopyButton';
import { useRequestStatus } from '@/shared/hooks/useRequestStatus';
import { currenciesData, CurrencyTypes } from './WalletPage.const';
import { Wallet } from './components/Wallet';

import './WalletPage.scss';

const enum FormInputNames {
	RECEIVER = 'receiver',
	AMOUNT = 'amount'
};

type WalletType = {
	type: CurrencyTypes;
	balance: string;
};

type WithdrawFormData = {
	[FormInputNames.AMOUNT]?: string;
	[FormInputNames.RECEIVER]?: string;
};

export const WalletPage = () => {
	const { provider, client } = useWallet();
	const { isFetching, setFetching, setFail, setSuccess } = useRequestStatus();
	const withdrawRequestStatus = useRequestStatus();

	const [wallets, setWallets] = useState<WalletType[]>([]);
	const [modalDepositIsOpen, setDepositIsOpen] = useState(false);
	const [modalWithdrawIsOpen, setWithdrawIsOpen] = useState(false);
	const [formData, setFormData] = useState<WithdrawFormData | null>(null)

	const publicKey = provider?.wallet.publicKey.toString();

	async function fetchWallet(currency: CurrencyTypes): Promise<WalletType | null> {
		if (client == null) {
			throw new Error('Client is not initialized');
		}

		const token = currenciesData[currency].token;
		const balance = await client.fetchBalance(token ? new web3.PublicKey(token) : void 0);

		if (balance == null) {
			return null;
		}

		return {
			type: currency,
			balance: balance.toFixed(2)
		};
	}

	function hasNeededKeys<T extends Record<string, unknown>>(obj: T, keys: string[]): obj is Required<T> {
		for (const key of keys) {
			if (obj[key] == null) {
				return false;
			}
		}

		return true;
	}

	async function handleWithdrawSubmit() {
		if (
			client == null ||
			provider == null ||
			formData == null ||
			!hasNeededKeys<WithdrawFormData>(formData, [FormInputNames.AMOUNT, FormInputNames.RECEIVER])
		) {
			return;
		}

		try {
			withdrawRequestStatus.setFetching();

			const tx = await client.transfer(
				new web3.PublicKey(formData[FormInputNames.RECEIVER]),
				parseFloat(formData[FormInputNames.AMOUNT])
			);

			const hash = await provider.sendAndConfirm(tx);

			console.log(hash);
			withdrawRequestStatus.setSuccess();
			setWithdrawIsOpen(false);
		} catch (err) {
			console.error(err);
			withdrawRequestStatus.setFail();
		}
	}

	function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
		const { value, name } = event.currentTarget;

		if (value == null || (name !== FormInputNames.AMOUNT && name !== FormInputNames.RECEIVER)) {
			return;
		}

		setFormData((data) => ({
			...data,
			[name]: value
		}));
	} 

	useEffect(() => {
		setFetching();

		Promise.allSettled([
			fetchWallet(CurrencyTypes.USDT),
			fetchWallet(CurrencyTypes.USDC),
			fetchWallet(CurrencyTypes.SOL),
		])
			.then((responses) => {
				const wallets = responses
					.map((resp) => {
						if (resp.status === 'fulfilled' && resp.value !== null) {
							return resp.value;
						}
					})
					.filter((value): value is WalletType => Boolean(value));

				setWallets(wallets);
				setSuccess();
			})
			.catch(setFail);
	}, []);

	const renderContent = () => {
		if (isFetching) {
			return (
				<>
					<Wallet.Skeleton />
					<Wallet.Skeleton />
					<Wallet.Skeleton />
				</>
			);
		}

		return wallets.map((wallet) => (
			<Wallet
				key={wallet.type}
				imagePath={currenciesData[wallet.type].imagePath}
				publicName={currenciesData[wallet.type].publicName}
				balance={`${wallet.balance} ${wallet.type}`}
			/>
		));
	};

	return (
		<Page>
			<div className="wallet-page">
				<Typography className="wallet-page__title" variant="h1">Wallet</Typography>
				<div className="container">
					<Box className="wallet-page__box">
						{/* <Typography variant="p">Your Balance</Typography>
						<Typography className="wallet-page__box-title" variant="h1">$ 00.00</Typography> */}
						<div className="wallet-page__box-actions">
							<Button fullWidth theme='primary' onClick={() => setDepositIsOpen(true)}>Deposit</Button>
							<Button fullWidth theme='primary-light' onClick={() => setWithdrawIsOpen(true)}>Withdraw</Button>
						</div>
					</Box>
				</div>
				<Card strategy="max-height">
					<div className="wallet-page__card-inner">
						<div className="wallet-list">
							{renderContent()}
						</div>
						<div className="wallet-page__action-wrapper">
							<Button disabled className="wallet-page__action" fullWidth theme='secondary'>Link wallet</Button>
						</div>
					</div>
				</Card>
			</div>

			{
				publicKey && (
					<Modal
						isOpen={modalDepositIsOpen}
						className="wallet-page__modal"
						onClose={() => setDepositIsOpen(false)}
						hasCloseButton={false}
						title={<div className="wallet-page__modal-header">Deposit</div>}
					>
						<div className="wallet-page__modal-deposit">
							<div className="wallet-page__modal-deposit-inner">
								<Typography variant='p' className="wallet-page__modal-deposit-value">
									{publicKey}
								</Typography>
								<CopyButton value={publicKey} />
							</div>
						</div>
					</Modal>
				)
			}

			<Modal
				isOpen={modalWithdrawIsOpen}
				className="wallet-page__modal"
				onClose={() => setWithdrawIsOpen(false)}
				hasCloseButton={false}
				title={<div className="wallet-page__modal-header">Withdraw</div>}
			>
				<Form onSubmit={handleWithdrawSubmit}>
					<div className="wallet-page__modal-form">
						<div className="wallet-page__modal-form-title">Receiver</div>
						<div className="wallet-page__modal-form-input">
							<Input 
								name={FormInputNames.RECEIVER}
								type="string"
								placeholder="Type or paste"
								value={formData?.[FormInputNames.RECEIVER]}
								onChange={handleInputChange}
								disabled={withdrawRequestStatus.isFetching}
							/>
						</div>
						<div className="wallet-page__modal-form-title">Amount</div>
						<div className="wallet-page__modal-form-input">
							<Input 
								name={FormInputNames.AMOUNT}
								type="number"
								placeholder="Type or paste"
								value={formData?.[FormInputNames.AMOUNT]}
								onChange={handleInputChange}
								disabled={withdrawRequestStatus.isFetching}
							/>
						</div>
					</div>
					<div className="wallet-page__modal-button">
						<Button theme='primary' type="submit" fullWidth disabled={withdrawRequestStatus.isFetching}>
							WITHDRAW
						</Button>
					</div>
				</Form>
			</Modal>
		</Page>
	);
};