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

import './CryptoPage.scss';

export const CryptoPage = () => {
	const navigate = useNavigate();

	const { id } = useParams();
	const { client, provider } = useWallet();

	const [address, setAddress] = useState<string>('');
	const [name, setName] = useState<string>('SOL');
	const [leftName, setLeftName] = useState<string>('UP');
	const [rightName, setRightName] = useState<string>('DOWN');
	const [leftVotesPercent, setLeftVotesPercent] = useState<string>('70.10');
	const [rightVotesPercent, setRightVotesPercent] = useState<string>('29.90');
	const [time, setTime] = useState<string>('1H');
	const [modalFees, setModalFees] = useState(false);
  const [leftModalIsOpen, setLeftModalOpen] = useState(false);
	const [rightModalIsOpen, setRightModalOpen] = useState(false);
	const [managerFee, setManagerFee] = useState<number>(0);
	const [token, setToken] = useState<string>('');
	const [tokenAddress, setTokenAddress] = useState<string>('');
	const [potentialReward, setPotentialReward] = useState<number | null>(1000);
	const [betAmount] = useState<number>(0);
	const [choice, setChoice] = useState<number>(0);

	useEffect(() => {
		/**
		 * Временно здесь вызываем функцию, потому что пока непонятно, что должно её вызывать
		 */
		calculatePotentialReward(betAmount, choice);
	}, [betAmount, choice]);

	const fetchData = async (address: web3.PublicKey) => {
    try {
      if (client == null) {
        throw new Error('Client is not initialized');
      }

      const betting = await client.fetchBetting(address);
      const name = betting.name;

      setAddress(address.toString());
      setTokenAddress(betting.token == null ? '' : betting.token.toString());
      setToken(
        await getTokenSymbol(
          'https://api.devnet.solana.com', 
          betting.token == null
            ? undefined
            : betting.token.toString()
        )
      );

      const leftVotesAmount = Number(betting.leftVotesAmount);
      const rightVotesAmount = Number(betting.rightVotesAmount);
      const totalVotes = leftVotesAmount + rightVotesAmount;
      const leftVotesPercent = totalVotes !== 0 ? (leftVotesAmount / totalVotes * 100).toFixed(2) : '0.00';
      const rightVotesPercent = totalVotes !== 0 ? (rightVotesAmount / totalVotes * 100).toFixed(2) : '0.00';

      const startDate = Number(betting.startTime) * 1000;
      const endDate = Number(betting.endTime) * 1000;
      const bettingTime = endDate - startDate;

      const bettingDays = Math.floor(bettingTime / (1000 * 60 * 60 * 24));
      const bettingHours = Math.floor((bettingTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const bettingMinutes = Math.floor((bettingTime % (1000 * 60 * 60)) / (1000 * 60));

      const formattedBettingTime = [
        `${bettingDays.toString().padStart(2, '0')}d`,
        `${bettingHours.toString().padStart(2, '0')}h`,
        `${bettingMinutes.toString().padStart(2, '0')}m`
      ].join(' ');

      setName(name.slice(0, name.indexOf('#')));
      setLeftName(betting.leftOption);
      setRightName(betting.rightOption);
      setLeftVotesPercent(leftVotesPercent);
      setRightVotesPercent(rightVotesPercent);
      setTime(formattedBettingTime);
      setManagerFee(betting.fee / 10);
    } catch (err) {
      console.error(err);
    }
	};

	const calculatePotentialReward = async (amount: number, side: number) => {
		try {
			if (client == null) {
				throw new Error('Client is not initialized');
			}
	
			setChoice(side);
	
			const potentialReward = await client.calculatePotentialReward(new web3.PublicKey(address), amount, side);
	
			setPotentialReward(isNaN(potentialReward) ? 0.00 : potentialReward);
		} catch (error) {
			console.error('Error calculate potential reward:', error);
		}
	};
	
	const submitBet = async () => {
		try {
			if (client == null || provider == null) {
				throw new Error('Client is not initialized');
			}
	
			const { tx } = await client.bet({ betting: new web3.PublicKey(address), amount: betAmount, choice });
			const hash = await provider.sendAndConfirm(tx);

			console.log(hash);
			navigate(Routes.HOME);
		} catch (error) {
			console.error('Error submitting bet:', error);
		}
	};

	useEffect(() => {
		if (id) {
			fetchData(new web3.PublicKey('4kMtMnYWFbsMc7M3jcdnfCceHaiXmrqaMz2QZQAmn88i'));
		}
	}, [id]);

	const modalRows = [
		{
			title: <><span>Manager fee:</span> {managerFee}%</>,
			description: 'The percentage of the rate allocated to the manager&apos;s wallet after deducting the platform fee.'
		},
		{
			title: <><span>Token:</span> {token}</>,
			description: 'Ruffle currency symbol'
		}
	];

	if (tokenAddress) {
		modalRows.push({
			title: <><span>Token address:</span> {tokenAddress}</>,
			description: 'Ruffle currency address'
		});
	}

	return (
		<Page hasNavBar={false}>
			<div className="crypto-card-page">
				<Card strategy='min-height'>
          <div className="crypto-card-page__card-inner">
            <Card.Header>
							<Typography variant="h2">Token Price</Typography>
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
                  <span>{leftVotesPercent}% Buys</span>
                  <span>{rightVotesPercent}% Sells</span>
                </div>
              </div>
            </div>

            {potentialReward !== null && (
              <div className="crypto-card-page__reward">
                <Typography variant="h4">Potential Reward: {potentialReward.toFixed(2)}</Typography>
              </div>
            )}

            <div className="crypto-card-page__actions">
              <Button fullWidth theme='positive' onClick={() => setLeftModalOpen(true)}>GO {leftName}</Button>
              <Button fullWidth theme='negative' onClick={() => setRightModalOpen(true)}>GO {rightName}</Button>
            </div>

          </div>
				</Card>
			</div>

			<Modal
				isOpen={modalFees}
				onClose={() => setModalFees(false)}
				title="Info"
			>
				<Modal.Table
					rows={modalRows}
				/>
			</Modal>

			<Modal
				isOpen={leftModalIsOpen || rightModalIsOpen}
				className="crypto-card-page__modal"
				onClose={() => leftModalIsOpen ? setLeftModalOpen(false) : setRightModalOpen(false)}
				hasCloseButton={false}
				title={
					<div className="crypto-card-page__modal-header">
						Prediction: <span>GO {leftModalIsOpen ? leftName : rightName}</span>
					</div>
				}
			>
				<Form onSubmit={submitBet}>
					<div className="crypto-card-page__modal-form">
						<div className="crypto-card-page__modal-form-title">Amount in SOL:</div>
						<div className="crypto-card-page__modal-form-input">
							<Input 
								name="amount"
								type="text"
								placeholder="min: 00.001"
							/>
						</div>
					</div>
					<div className="crypto-card-page__modal-reward">
						<div className="crypto-card-page__modal-reward-title">Potential reward</div>
						<div className="crypto-card-page__modal-reward-count">0.18 SOL</div>
					</div>
					<div className="crypto-card-page__modal-button">
						<Button theme='primary' type="submit" fullWidth>
							BET
						</Button>
					</div>
				</Form>
			</Modal>
		</Page>
	);
};
