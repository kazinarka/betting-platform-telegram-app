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
import { formatTime, getTimeComponents } from '@/helpers/time';
import { useRequestStatus } from '@/shared/hooks/useRequestStatus';
import { BettingResultTypes, extractBettingName, normalizeBettingResult } from '@/helpers/betting';

import './HomePage.scss';

export const HomePage = () => {
	const { provider, client } = useWallet();
	const { isFetching, setFetching, setFail, setSuccess } = useRequestStatus();
	const hasFetched = useRef(false);

	const [modalFees, setModalFees] = useState(false);
	const [totalBettings, setTotalBettings] = useState<number>(0);
	const [balance, setBalance] = useState<number>(0);
	const [orders, setOrders] = useState<OrderListItem[]>([]);
	const [platformFee, setPlatformFee] = useState<number>(0);
	const [referralFee, setReferralFee] = useState<number>(0);

	const fetchData = async () => {
		try {
			if (client == null || provider == null) {
				throw new Error('Client is not initialized');
			}

			const manager = new web3.PublicKey(import.meta.env.VITE_MANAGER_PUBLIC_KEY);

			const bets = await client.fetchBetsByWalletSortedRecent(
				provider.wallet.publicKey,
				manager,
				true
			);

			const balance = await client.fetchBalance();
			const config = await client.findConfig();

			setPlatformFee(config.platformFee / 10);
			setReferralFee(config.referralFee / 10);

			if (balance != null) {
				setBalance(Number(balance.toFixed(2)));
			}

			const totalBettings = (await client.findBettingsFiltered(manager)).length;

			setTotalBettings(totalBettings);

			const orders: OrderListItem[] = await Promise.all(bets.map(async (bet: any) => {
				const betting = await client.fetchBetting(bet.account.betting);
				const name = extractBettingName(betting);
				const normalizedResult: BettingResultTypes =
					normalizeBettingResult(betting.result, bet.account.choice);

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

				let formattedTime: string;
				
				if (timeLeft <= 0 && normalizedResult === BettingResultTypes.IN_PROGRESS) {
					formattedTime = 'Waiting for result...';
				} else {
					const { days, hours, minutes } = getTimeComponents(timeLeft);

					formattedTime = formatTime(days, hours, minutes);
				}

				const { days: bettingDays, hours: bettingHours, minutes: bettingMinutes } = getTimeComponents(bettingTime);
				const formattedBettingTime = formatTime(bettingDays, bettingHours, bettingMinutes);

				return {
					name,
					token: bet.publicKey.toString(),
					coll: formattedChoice,
					time: formattedBettingTime,
					content: formattedTime,
					value: timeLeft,
					result: normalizedResult
				};
			}));

			setOrders(orders);
		} catch (error) {
			console.error('Error fetching data:', error);

			throw error;
		}
	};

	useEffect(() => {
		if (hasFetched.current) return;

		hasFetched.current = true;
		setFetching();
		fetchData()
			.then(setSuccess)
			.catch(setFail);
	}, []);

	return (
		<Page>
			<div className="home-page">
				<Typography className="home-page__subtitle" variant="h1" style="h3">Your Balance</Typography>
				<Typography className="home-page__title" style="h1">
					<img src="/solana.png" />
					{`${balance} SOL`}
				</Typography>
				<Box className="home-page__total">
					<div className="home-page__total-inner">
						<Typography style="h3">Total Ruffles:</Typography>
						<Typography className="home-page__total-count" style="h1">{totalBettings}</Typography>
					</div>
				</Box>
				<Card strategy='max-height'>
					<div className="home-page__card-inner">
						<Card.Header>
							<Typography variant="h3">Your orders</Typography>
							<Button size="small" theme='tertiary' onClick={() => setModalFees(true)}>Fees</Button>
						</Card.Header>
						<div className="order-list">
							{
								isFetching ? <OrderList.Skeleton /> : <OrderList data={orders} />
							}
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
