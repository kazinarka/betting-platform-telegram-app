/** eslint-disable */
import { useEffect, useState } from 'react';
import { web3 } from '@coral-xyz/anchor';
import { Page } from '@/components/Page';
import { Modal } from '@/components/Modal';
import { Card } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Typography } from '@/shared/ui/typography';
import { useParams } from 'react-router-dom';
import { useWallet } from '@/contexts/WalletContext';
import { getTokenSymbol } from '@/sdk';
import { useNavigate } from 'react-router-dom';
import { Form } from '@/shared/ui/form';
import { Input } from '@/shared/ui/input';
import { Routes } from '@/navigation/const';
import { formatTime, getTimeComponents } from '@/helpers/time';
import { getFormattedPercent } from '@/helpers/percent';
import { useRequestStatus } from '@/shared/hooks/useRequestStatus';
import { setThreshold } from '@/helpers/promise';

import './CryptoPage.scss';

const enum ChoiceTypes {
	LEFT = 1,
	RIGHT = 2
}

const enum BettingTypes {
	FINANCE = 'Crypto',
	SPORT = 'Sport',
	EVENTS = 'Events'
}

const bettingTypeToTitleMap: Record<BettingTypes, string> = {
	[BettingTypes.FINANCE]: 'Token Price',
	[BettingTypes.SPORT]: 'Sport Event',
	[BettingTypes.EVENTS]: 'Event'
};

export const CryptoPage = () => {
	const navigate = useNavigate();

	const { id } = useParams();
	const { client, provider } = useWallet();
	const dataRequestStatus = useRequestStatus();
	const rewardRequestStatus = useRequestStatus();
	const betRequestStatus = useRequestStatus();

	const [address, setAddress] = useState<string>('');
	const [name, setName] = useState<string>('');
	const [leftName, setLeftName] = useState<string>('');
	const [rightName, setRightName] = useState<string>('');
	const [leftVotesPercent, setLeftVotesPercent] = useState<string>('');
	const [rightVotesPercent, setRightVotesPercent] = useState<string>('');
	const [time, setTime] = useState<string>('');
	const [modalFees, setModalFees] = useState(false);
	const [managerFee, setManagerFee] = useState<number>(0);
	const [token, setToken] = useState<string>('');
	const [tokenAddress, setTokenAddress] = useState<string>('');
	const [potentialReward, setPotentialReward] = useState<number | null>(null);
	const [betAmount, setBetAmount] = useState<number | null>(null);
	const [choice, setChoice] = useState<number | null>(null);
	const [bettingType, setBettingType] = useState<BettingTypes | null>(null);

	const fetchData = async (address: web3.PublicKey) => {
		try {
			if (client == null) {
				throw new Error('Client is not initialized');
			}

			const betting = await client.fetchBetting(address);
			const name = betting.name;

			setBettingType(betting.description as BettingTypes);
			setAddress(address.toString());
			setTokenAddress(betting.token == null ? '' : betting.token.toString());
			setToken(
				await getTokenSymbol(
					import.meta.env.VITE_WALLET_PROVIDER_URL,
					betting.token == null
						? undefined
						: betting.token.toString()
				)
			);

			const leftVotesAmount = Number(betting.leftVotesAmount);
			const rightVotesAmount = Number(betting.rightVotesAmount);
			const totalVotes = leftVotesAmount + rightVotesAmount;
			const leftVotesPercent = getFormattedPercent(leftVotesAmount, totalVotes);
			const rightVotesPercent = getFormattedPercent(rightVotesAmount, totalVotes);

			const startDate = Number(betting.startTime) * 1000;
			const endDate = Number(betting.endTime) * 1000;
			const bettingTime = endDate - startDate;

			const { days: bettingDays, hours: bettingHours, minutes: bettingMinutes } = getTimeComponents(bettingTime);
			const formattedBettingTime = formatTime(bettingDays, bettingHours, bettingMinutes);

			setName(name.slice(0, name.indexOf('#')));
			setLeftName(betting.leftOption);
			setRightName(betting.rightOption);
			setLeftVotesPercent(leftVotesPercent);
			setRightVotesPercent(rightVotesPercent);
			setTime(formattedBettingTime);
			setManagerFee(betting.fee / 10);
		} catch (err) {
			console.error(err);

			throw err;
		}
	};

	const calculatePotentialReward = async (amount: number | null, side: ChoiceTypes) => {
		try {
			if (client == null) {
				throw new Error('Client is not initialized');
			}

			if (amount == null) {
				throw new Error('Enter bet amount');
			}

			rewardRequestStatus.setFetching();

			const potentialReward = await client.calculatePotentialReward(new web3.PublicKey(address), amount, side);
			
			setChoice(side);
			setPotentialReward(isNaN(potentialReward) ? 0.00 : potentialReward);
			rewardRequestStatus.setSuccess();
		} catch (error) {
			rewardRequestStatus.setFail();

			console.error('Error calculate potential reward:', error);
		}
	};
	
	const handleSubmitBet = async () => {
		rewardRequestStatus.setFetching();

		try {
			if (client == null || provider == null) {
				throw new Error('Client is not initialized');
			}

			if (betAmount == null || choice == null) {
				throw new Error('Enter bet amount');
			}
	
			const { tx } = await client.bet({ betting: new web3.PublicKey(address), amount: betAmount, choice });
			const hash = await provider.sendAndConfirm(tx);

			console.log(hash);
			rewardRequestStatus.setSuccess();
			navigate(Routes.HOME);
		} catch (error) {
			rewardRequestStatus.setFail();
			console.error('Error submitting bet:', error);
		}
	};

	useEffect(() => {
		if (id) {
			const request = Promise.all([
				setThreshold(500),
				fetchData(new web3.PublicKey(id))
			]);

			dataRequestStatus.setFetching();

			request
				.then(dataRequestStatus.setSuccess)
				.then(dataRequestStatus.setFail);
		}
	}, [id]);

	const modalRows = [
		{
			title: <><span>Manager fee:</span> {managerFee}%</>,
			description: <>The percentage of the rate allocated to the manager&apos;s wallet after deducting the platform fee.</>
		},
		{
			title: <><span>Token:</span> {token}</>,
			description: 'Ruffle currency symbol'
		}
	];

	if (tokenAddress) {
		modalRows.push({
			title: <><span>Token address:</span> <i className='crypto-card-page__token-address'>{tokenAddress}</i></>,
			description: 'Ruffle currency address'
		});
	}

	const renderContent = () => {
		if (dataRequestStatus.isFetching) {
			return (
				<div className="crypto-card-page-skeleton">
					<Card.Header>
						<div className="crypto-card-page-skeleton__title" />
						<div className="crypto-card-page-skeleton__button" />
					</Card.Header>
					<div className="crypto-card-page-skeleton__desc"></div>
				</div>
			);
		}

		return (
			<>
				<Card.Header>
					{bettingType && <Typography variant="h2">{bettingTypeToTitleMap[bettingType]}</Typography>}
					<Button size="small" theme='light' onClick={() => setModalFees(true)}>info</Button>
				</Card.Header>
				
				<div className="crypto-card-page__desc">
					{name}
					<span>|</span>
					{time}
				</div>

				<div className="crypto-card-stats">
					<Typography variant="h3">Ruffle</Typography>
					<div className="crypto-card-stats__block">
						<div className="crypto-card-stats__title">Statistics</div>
						<div className="crypto-card-stats__scale">
							<div
								style={{
									width: (leftVotesPercent === '0.00' && rightVotesPercent === '0.00')
										? '50.00%'
										: `${leftVotesPercent}%`
								}}
								className="crypto-card-stats__scale--active"
							></div>
						</div>
						<div className="crypto-card-stats__footer">
							<span>{leftVotesPercent}%</span>
							<span>{rightVotesPercent}%</span>
						</div>
					</div>
				</div>

				<Form onSubmit={handleSubmitBet}>
					<div className="crypto-card-form">
							<Input
								name="amount"
								type="number"
								placeholder="Enter bet amount"
								value={betAmount ? String(betAmount) : ''}
								onChange={(e) => {
									const numValue = parseFloat(e.target.value);

									setBetAmount(isNaN(numValue) ? null : numValue);
								}}
								step="0.01"
								min="0.01"
							/>
					</div>

					<div className="crypto-card-page__actions">
						<Button
							type="button"
							fullWidth
							theme='positive'
							disabled={betAmount == null || rewardRequestStatus.isFetching}
							onClick={() => calculatePotentialReward(betAmount, ChoiceTypes.LEFT)}
						>
							GO {leftName}
						</Button>
						<Button
							type="button"
							fullWidth
							theme='negative'
							disabled={betAmount == null || rewardRequestStatus.isFetching}
							onClick={() => calculatePotentialReward(betAmount, ChoiceTypes.RIGHT)}
						>
							GO {rightName}
						</Button>
					</div>

					{potentialReward !== null && (
						<div className="crypto-card-page__reward">
							<Typography variant="h4">Potential Reward: {potentialReward.toFixed(2)}</Typography>
						</div>
					)}

					<Button
						disabled={betAmount == null || betRequestStatus.isFetching}
						type='submit'
						fullWidth
						theme="primary"
						className="crypto-card-page__submit"
					>
						Submit Bet
					</Button>
				</Form>
			</>
		);
	};

	return (
		<Page hasNavBar={false}>
			<div className="crypto-card-page">
				<Card strategy='min-height'>
					<div className="crypto-card-page__card-inner">
						{renderContent()}
					</div>
				</Card>
			</div>

			<Modal
				isOpen={modalFees}
				onClose={() => setModalFees(false)}
				title="Info"
			>
				<Modal.Table rows={modalRows} />
			</Modal>
		</Page>
	);
};
