import type { Bet, Betting } from '@/sdk';

export const enum BettingResultTypes {
	WON = 'won',
	IN_PROGRESS = 'in_progress',
	DRAW = 'draw',
	LOST = 'lost'
}

export const formatBettingResult = (result: BettingResultTypes): string => {
	const resultToFormattedResultMap = {
		[BettingResultTypes.DRAW]: 'Draw',
		[BettingResultTypes.IN_PROGRESS]: 'In Progress',
		[BettingResultTypes.LOST]: 'Lost',
		[BettingResultTypes.WON]: 'Won'
	};

	return resultToFormattedResultMap[result];
};

export const normalizeBettingResult =
	(result: Betting['result'], choice: number): BettingResultTypes => {
		const parsed = JSON.stringify(result);

		let resultIndex;

		if (parsed.includes('left')) {
			resultIndex = 1;
		} else if (parsed.includes('right')) {
			resultIndex = 2;
		} else if (parsed.includes('draw')) {
			resultIndex = 3;
		} else {
			resultIndex = 0;
		}

		let normalizedResult: BettingResultTypes;

		if (resultIndex === choice) {
			normalizedResult = BettingResultTypes.WON;
		} else if (resultIndex === 0) {
			normalizedResult = BettingResultTypes.IN_PROGRESS;
		} else if (resultIndex === 3) {
			normalizedResult = BettingResultTypes.DRAW;
		} else {
			normalizedResult = BettingResultTypes.LOST;
		}

		return normalizedResult;
	};

export const extractBettingName = (betting: Betting) => betting.name.slice(0, betting.name.indexOf('#'));

/**
 * Calculates the reward based on the betting result
 *
 * @param bet - The user's bet details
 * @param betting - The overall betting details
 * @returns The calculated reward as a formatted string (e.g., "10.50") or `0` if the bet was lost
 */
export const calculateReward = (bet: Bet, betting: Betting, precision: number) => {
	const result: BettingResultTypes =
			normalizeBettingResult(betting.result, bet.choice);

	if (result === BettingResultTypes.DRAW) {
		return (Number(bet.amount) / precision).toFixed(2);
	}

	if (result === BettingResultTypes.WON && bet.choice === 1) {
		const betSharePercent = bet.amount / betting.leftTokenAmount;
		const rewardAmount = betting.rightTokenAmount * betSharePercent;

		return ((bet.amount + rewardAmount) / precision).toFixed(2);
	}

	if (result === BettingResultTypes.WON && bet.choice === 2) {
		const betSharePercent = bet.amount / betting.rightTokenAmount;
		const rewardAmount = betting.leftTokenAmount * betSharePercent;

		return ((bet.amount + rewardAmount) / precision).toFixed(2);
	}

	return 0..toFixed(2);
};
