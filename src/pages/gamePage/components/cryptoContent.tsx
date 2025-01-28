import { useEffect, useRef, useState } from 'react';
import { web3 } from '@coral-xyz/anchor';
import { Card } from '@/shared/ui/card';
import { Link } from 'react-router-dom';
import { useWallet } from '@/contexts/WalletContext';
import { Routes } from '@/navigation/const';
import { getRoute } from '@/navigation/routes';

import './style.scss';

export interface CryptoData {
	name: string;
	bettingAddress: string;
}

const mocks: CryptoData[] = [
	{
		bettingAddress: '1231231',
		name: 'Solana'
	},
	{
		bettingAddress: '1231231',
		name: 'Elephant'
	}
]

export const CryptoContent = () => {
	const { client } = useWallet();
	const hasFetched = useRef(false);
	const [ruffles, setRuffles] = useState<CryptoData[]>(mocks);

	const fetchData = async () => {
		try {
			if (client == null) {
				throw new Error('Client is not initialized');
			}

			let bettings: any = await client.findBettingsFiltered(
				new web3.PublicKey('4kMtMnYWFbsMc7M3jcdnfCceHaiXmrqaMz2QZQAmn88i'),
				undefined,
				undefined,
				'Crypto'
			);

			const currentTime = Date.now();

			bettings = await Promise.all(
				bettings
					.map(async (betting: any) => {
						const endTime = new Date(Number(betting.account.endTime) * 1000);

						if (endTime.getTime() - currentTime > 0) {
							const name = betting.account.name;
							const address = betting.publicKey;

							return {
								name: name.slice(0, name.indexOf('#')),
								bettingAddress: address.toString()
							};
						}
					})
			);

			setRuffles(bettings.filter((betting: any) => betting !== undefined && !betting.name.includes('USDT')));
		} catch (err) {
			console.error(err);
		}
	};

	useEffect(() => {
		if (hasFetched.current) return;

		hasFetched.current = true;
		fetchData();
	}, [ruffles]);

	return (
		<div className="game-page-tab">
			<img className="game-page-tab__image" src="/chart.png" />
			<Card strategy='max-height' className="game-page-tab__card">
				<div className='game-page-tab__card-inner'>
					{
						ruffles && ruffles.map((data) => (
							<Link
								className="game-page-tab__crypto-block"
								to={getRoute(Routes.CRYPTO, data.bettingAddress)}
								key={data.bettingAddress}
							>
								<div className="game-page-tab__crypto-image">
									<img src="/coin.png" alt="" />
								</div>
								<div className="game-page-tab__crypto-title">{data.name}</div>
								<div className="game-page-tab__crypto-next">
									<svg viewBox="0 0 11 20" fill="none" xmlns="http://www.w3.org/2000/svg">
										{/* eslint-disable-next-line max-len */}
										<path d="M10.5484 9.63229C10.6491 9.73133 10.7291 9.84917 10.7836 9.979C10.8381 10.1088 10.8662 10.2481 10.8662 10.3887C10.8662 10.5294 10.8381 10.6686 10.7836 10.7985C10.7291 10.9283 10.6491 11.0461 10.5484 11.1452L1.9537 19.6685C1.85383 19.7683 1.73501 19.8476 1.60409 19.9017C1.47317 19.9558 1.33275 19.9836 1.19092 19.9836C1.0491 19.9836 0.908674 19.9558 0.777756 19.9017C0.646837 19.8476 0.528014 19.7683 0.42814 19.6685C0.327444 19.5694 0.247519 19.4516 0.192976 19.3218C0.138433 19.1919 0.110352 19.0527 0.110352 18.912C0.110352 18.7714 0.138433 18.6321 0.192976 18.5023C0.247519 18.3725 0.327444 18.2546 0.42814 18.1556L8.27083 10.3887L0.42814 2.62187C0.225837 2.42125 0.112185 2.14915 0.112185 1.86543C0.112185 1.58171 0.225837 1.3096 0.42814 1.10898C0.630442 0.908362 0.904823 0.795654 1.19092 0.795654C1.47702 0.795654 1.7514 0.908362 1.9537 1.10898L10.5484 9.63229Z" fill="white" />
									</svg>
								</div>
							</Link>
						))
					}
				</div>
			</Card>
		</div>
	);
};
