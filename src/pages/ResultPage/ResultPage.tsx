import clsx from 'clsx';
import { useCallback, useEffect, useState } from 'react';
import { type Bet, getTokenSymbol } from '@/sdk';
import { useNavigate, useParams } from 'react-router-dom';
import { Page } from '@/components/Page';
import { Typography } from '@/shared/ui/typography';
import { Button } from '@/shared/ui/button';
import { useRequestStatus } from '@/shared/hooks/useRequestStatus';
import { useWallet } from '@/contexts/WalletContext';
import {
	calculateReward,
	extractBettingName,
	formatBettingResult,
	normalizeBettingResult,
	BettingResultTypes
} from '@/helpers/betting';
import { formatTime, getTimeComponents } from '@/helpers/time';
import { Routes } from '@/navigation/const';
import { Spinner } from '@/shared/ui/spinner';

import './ResultPage.scss';
import {getMint} from "@solana/spl-token";

interface ResultPageData {
	result: BettingResultTypes;
	imagePath: string | null;
	rateName: string;
	orderDate: string;
	orderEndDate: string;
	orderDuration: string;
	choice: string;
	reward: string;
	token: string;
}

const resultToImageMap: Record<BettingResultTypes, ResultPageData['imagePath']> = {
	[BettingResultTypes.WON]: '/won.png',
	[BettingResultTypes.LOST]: '/loss.png',
	[BettingResultTypes.DRAW]: '/draw.png',
	[BettingResultTypes.IN_PROGRESS]: null
};

export const ResultPage = () => {
	const params = useParams<{id: string}>();
	const navigate = useNavigate();
	const dataRequestStatus = useRequestStatus();
	const claimRequestStatus = useRequestStatus();
	const { client, provider } = useWallet();

	const [results, setResults] = useState<ResultPageData | null>(null);
	const [bet, setBet] = useState<Bet>();

	async function fetchData(id: string) {
		if (client == null || provider == null) {
			throw new Error('Client is not initialized');
		}

		const bet = await client.fetchBet(id); // Данные голоса
		const betting = await client.fetchBetting(bet.betting);
		const token = await getTokenSymbol(
			provider.connection.rpcEndpoint,
			betting.token == null
				? undefined
				: betting.token.toString()
			);

		const name = extractBettingName(betting);
		const formattedChoice = bet.choice === 1 ? betting.leftOption : betting.rightOption;
		const formattedResult: BettingResultTypes =
			normalizeBettingResult(betting.result, bet.choice);

		const orderDate = (new Date(Number(bet.timestamp) * 1000));
		const startDate = (new Date(Number(betting.startTime) * 1000));
		const endDate = (new Date(Number(betting.endTime) * 1000));

		const startTime = startDate.getTime();
		const endTime = endDate.getTime();
		const bettingTime = endTime - startTime;

		const { days: bettingDays, hours: bettingHours, minutes: bettingMinutes } = getTimeComponents(bettingTime);
		const formattedBettingTime = formatTime(bettingDays, bettingHours, bettingMinutes);

		const formattedOrderDate = orderDate.toLocaleDateString('ru-RU', {
			year: 'numeric',
			month: '2-digit',
			day: '2-digit',
		});

		const formattedOrderEnd = endDate.toLocaleDateString('ru-RU', {
			month: '2-digit',
			day: '2-digit',
		});

        let precision;
        if (betting.token != null) {
            const mint = await getMint(client.program.provider.connection, bettingData.token)
            precision = 10 ** mint.decimals
        } else {
            precision = 1e9
        }

		const reward = calculateReward(bet, betting, precision);

		const results = {
			result: formattedResult,
			imagePath: resultToImageMap[formattedResult],
			rateName: name,
			orderDate: formattedOrderDate, // dd.mm.yyyy
			orderEndDate: formattedOrderEnd, // dd.mm
			orderDuration: formattedBettingTime, // dd.mm.yyyy
			choice: formattedChoice,
			reward,
			token
		};

		setResults(results);
		setBet(bet);
	}

	useEffect(() => {
		if (params.id == null) {
			return;
		}

		dataRequestStatus.setFetching();
		fetchData(params.id)
			.then(dataRequestStatus.setSuccess)
			.catch(dataRequestStatus.setFail);
	}, []);

	const getTableContent = useCallback(
		(results: ResultPageData): Array<Record<'title' | 'value', string>> => {
			const table = [];

			if (results.result === BettingResultTypes.DRAW) {
				table.push({
					title: 'Your guess',
					value: results.choice,
				});
			}

			if (results.result === BettingResultTypes.LOST || results.result === BettingResultTypes.WON) {
				table.push(
					{
						title: 'Order duration',
						value: results.orderDuration
					}
				);
			}

			table.push({
				title: 'Order time',
				value: results.orderDate
			});

			return table;
		},
		[]
	);

	const handleClaim = (bet: Bet, id: string) => {
		if (client == null || provider == null) {
			return;
		}

		claimRequestStatus.setFetching();

		client
			.claim({ betting: bet.betting })
			.then(({ tx }) => provider.sendAndConfirm(tx))
			.then(async () => {
				const bet = await client.fetchBet(id); // Обновляем данные голоса

				if (bet.claimed) {
					return;
				}

				throw new Error('Bet was not claimed for some reason');
			})
			.then(claimRequestStatus.setSuccess)
			.catch((err) => {
				console.error(err);
				claimRequestStatus.setFail();
			});
	};

	const renderRate = (results: ResultPageData) => {
		return (
			<div className="result-page__rate">
				{results.rateName}
				<div>|</div>
				<span>{results.orderEndDate}</span>
			</div>
		);
	};

	if (dataRequestStatus.isFetching) {
		return (
			<div className='result-page-spinner'>
				<Spinner />
			</div>
		);
	}

	if (params.id == null || results == null) {
		return null;
	}

	const table = getTableContent(results);

	return (
		<Page hasNavBar={false}>
			<div className={
				clsx('result-page', {
					'result-page--won': results.result === BettingResultTypes.WON,
					'result-page--lost': results.result === BettingResultTypes.LOST,
					'result-page--draw': results.result === BettingResultTypes.DRAW
				})}>
				<div className="result-page__header">
					{
						results && renderRate(results)
					}
					<Typography className='result-page__result' variant="h1">
						{formatBettingResult(results.result)}
					</Typography>
					{results.imagePath && <img className="result-page__image" src={results.imagePath} />}
				</div>
				{
					(results.result === BettingResultTypes.WON || results.result === BettingResultTypes.DRAW) && (
						<div className="result-page__won">
							You won <span>{results.reward} {results.token}</span>
						</div>
					)
				}
				<div className={clsx(
					'result-page__table',
					{
						'result-page__table--single-line': table.length <= 2
					}
				)}>
					{
						table.map((row, index) => (
							<div key={index} className="result-page__table-block">
								<div className="result-page__table-block-title">{row.title}:</div>
								<div className="result-page__table-block-desc">{row.value}</div>
							</div>
						))
					}
				</div>
				<div className="result-page__actions">
					{
						results.result === BettingResultTypes.LOST
							? <Button
									theme='primary'
									onClick={() => navigate(Routes.GAME)}
								>
									Try again!
								</Button>
							: <Button
									theme='primary'
									onClick={() => handleClaim(bet!, params.id!)}
									disabled={claimRequestStatus.isFetching || claimRequestStatus.isSuccess}
								>
									CLAIM!
								</Button>
					}
					<Button theme='secondary' onClick={() => navigate(Routes.HOME)}>LEAVE</Button>
				</div>
			</div>
		</Page>
	);
};
