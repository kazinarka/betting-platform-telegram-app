import { useEffect, useRef, useState } from 'react';
import { web3 } from '@coral-xyz/anchor';
import { Typography } from '@/shared/ui/typography';
import { Card } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Box } from '@/shared/ui/box';
import { Modal } from '@/components/Modal';
import { Page } from '@/components/Page';
import { type OrderListItem, OrderList } from '@/features/OrderList';
import { useWallet } from '@/contexts/WalletContext';
import { orders as mocks } from './HomePage.mocks';

import './HomePage.scss';

export const HomePage = () => {
	const { provider, client } = useWallet();
	const hasFetched = useRef(false);

	const [modalFees, setModalFees] = useState(false);
	const [totalBettings, setTotalBettings] = useState<number>(0);
	const [balance, setBalance] = useState<number>(0);
	const [orders, setOrders] = useState<OrderListItem[]>(mocks);
	const [platformFee, setPlatformFee] = useState<number>(0);
	const [referralFee, setReferralFee] = useState<number>(0);

	const fetchData = async () => {
		try {
			if (client == null || provider == null) {
				throw new Error('Client is not initialized');
			}

			const bets = await client.fetchBetsByWalletSortedRecent(
				provider.wallet.publicKey,
				new web3.PublicKey('4kMtMnYWFbsMc7M3jcdnfCceHaiXmrqaMz2QZQAmn88i'),
				true
			);

			const balance = await client.fetchBalance();
			const config = await client.findConfig();

			setPlatformFee(config.platformFee / 10);
			setReferralFee(config.referralFee / 10);

			if (balance != null) {
				setBalance(Number(balance.toFixed(2)));
			}

			setTotalBettings(
				(await client.findBettingsFiltered(new web3.PublicKey('4kMtMnYWFbsMc7M3jcdnfCceHaiXmrqaMz2QZQAmn88i'))).length
			);

			const orders = await Promise.all(bets.map(async (bet: any) => {
				const betting = await client.fetchBetting(bet.account.betting);
				const name = betting.name.slice(0, betting.name.indexOf('#'));
				const result = JSON.stringify(betting.result);

				let resultIndex;

				if (result.includes('left')) {
					resultIndex = 1;
				} else if (result.includes('right')) {
					resultIndex = 2;
				} else if (result.includes('draw')) {
					resultIndex = 3;
				} else {
					resultIndex = 0;
				}

				let resultFormatted: 'Won' | 'In Progress' | 'Draw' | 'Lost';

				if (resultIndex === bet.account.choice) {
					resultFormatted = 'Won';
				} else if (resultIndex === 0) {
					resultFormatted = 'In Progress';
				} else if (resultIndex === 3) {
					resultFormatted = 'Draw';
				} else {
					resultFormatted = 'Lost';
				}

				let formattedChoice;

				if (bet.account.choice === 1) {
					formattedChoice = betting.leftOption;
				} else {
					formattedChoice = betting.rightOption;
				}

				const currentTime = Date.now();
				const startDate = (new Date(Number(betting.startTime) * 1000)).getTime();
				const endDate = (new Date(Number(betting.endTime) * 1000)).getTime();
				const timeLeft = endDate - currentTime;
				const bettingTime = endDate - startDate;

				const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
				const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
				const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));

				const formattedTime = [
					`${days.toString().padStart(2, '0')}d`,
					`${hours.toString().padStart(2, '0')}h`,
					`${minutes.toString().padStart(2, '0')}m`
				].join(' ');

				const bettingDays = Math.floor(bettingTime / (1000 * 60 * 60 * 24));
				const bettingHours = Math.floor((bettingTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
				const bettingMinutes = Math.floor((bettingTime % (1000 * 60 * 60)) / (1000 * 60));

				const formattedBettingTime = [
					`${bettingDays.toString().padStart(2, '0')}d`,
					`${bettingHours.toString().padStart(2, '0')}h`,
					`${bettingMinutes.toString().padStart(2, '0')}m`
				].join(' ');

				return {
					name,
					coll: formattedChoice,
					time: formattedBettingTime,
					content: formattedTime,
					value: timeLeft,
					result: resultFormatted
				};
			}));

			setOrders(orders);
		} catch (error) {
			console.error('Error fetching data:', error);
		}
	};

	useEffect(() => {
		if (hasFetched.current) return;

		hasFetched.current = true;
		fetchData();
	}, [client]);

	return (
		<Page>
			<div className="home-page">
				<Typography className="home-page__subtitle" variant="h3">Your Balance</Typography>
				<Typography className="home-page__title" variant="h1">
					<img src="/solana.png" />
					{`${balance} SOL`}
				</Typography>
				<Box className="home-page__total">
					<div className="home-page__total-inner">
						<Typography variant="h3">Total Ruffles:</Typography>
						<Typography className="home-page__total-count" variant="h1">{totalBettings}</Typography>
					</div>
				</Box>
				<Card strategy='max-height'>
					<div className="home-page__card-inner">
						<Card.Header>
							<Typography variant="h3">Your orders</Typography>
							<Button size="small" theme='tertiary' onClick={() => setModalFees(true)}>Fees</Button>
						</Card.Header>
						<div className="order-list">
							<OrderList data={orders} />
						</div>
					</div>
				</Card>
			</div>
			<Modal
				isOpen={modalFees}
				onClose={() => setModalFees(false)}
				title='Fees'
			>
				<Modal.Table
					rows={[
						{
							title: <><span>Platform fee:</span> {platformFee}%</>,
							description: 'Percentage of the rate that goes to platform wallet'
						},
						{
							title: <><span>Referral fee:</span> {referralFee}%</>,
							description: 'Percentage of the platform fee that goes to referral wallet'
						}
					]}
				/>
			</Modal>
		</Page>
	);
};
