import { useState } from 'react';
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

import './WalletPage.scss';

export const WalletPage = () => {
	const { provider } = useWallet();

	const [modalDepositIsOpen, setDepositIsOpen] = useState(false);
	const [modalWithdrawIsOpen, setWithdrawIsOpen] = useState(false);

	const publicKey = provider?.wallet.publicKey.toString() ?? 'TEST_PUBLIC_KEY';

	return (
		<Page>
			<div className="wallet-page">
				<Typography className="wallet-page__title" variant="h1">Wallet</Typography>
				<div className="container">
					<Box className="wallet-page__box">
						<Typography variant="p">Your Balance</Typography>
						<Typography className="wallet-page__box-title" variant="h1">$ 00.00</Typography>
						<div className="wallet-page__box-actions">
							<Button fullWidth theme='primary' onClick={() => setDepositIsOpen(true)}>Deposit</Button>
							<Button fullWidth theme='primary-light' onClick={() => setWithdrawIsOpen(true)}>Withdraw</Button>
						</div>
					</Box>
				</div>
				<Card strategy="max-height">
					<div className="wallet-page__card-inner">
						<div className="wallet-list">
							<div className="wallet-item">
								<div className="wallet-item__img">
									<img src="/currence/usdt.png" />
								</div>
								<div className="wallet-item__title">USDT</div>
								<div className="wallet-item__balance">00.00 USDT</div>
							</div>
							<div className="wallet-item">
								<div className="wallet-item__img">
									<img src="/currence/usdc.png" />
								</div>
								<div className="wallet-item__title">USDC</div>
								<div className="wallet-item__balance">00.00 USDC</div>
							</div>
							<div className="wallet-item">
								<div className="wallet-item__img">
									<img src="solana.png" />
								</div>
								<div className="wallet-item__title">Solana</div>
								<div className="wallet-item__balance">00.00 SOL</div>
							</div>
						</div>
						<div className="wallet-page__action-wrapper">
							<Button className="wallet-page__action" fullWidth theme='secondary'>Link wallet</Button>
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
				<Form onSubmit={() => {}}>
					<div className="wallet-page__modal-form">
						<div className="wallet-page__modal-form-title">Receiver</div>
						<div className="wallet-page__modal-form-input">
							<Input 
								name="amount"
								type="text"
								placeholder="Type or paste"
							/>
						</div>
					</div>
					<div className="wallet-page__modal-button">
						<Button theme='primary' type="submit" fullWidth>
							WITHDRAW
						</Button>
					</div>
				</Form>
			</Modal>
		</Page>
	);
};