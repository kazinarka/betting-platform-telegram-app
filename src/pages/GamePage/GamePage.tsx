import { useCallback, useEffect, useState } from 'react';
import { ProgramAccount, web3 } from '@coral-xyz/anchor';
import { Page } from '@/components/Page';
import { Tabs } from '@/shared/ui/tabs';
import { useWallet } from '@/contexts/WalletContext';
import { Card } from '@/shared/ui/card';
import { getRoute } from '@/navigation/routes';
import { Routes } from '@/navigation/const';
import { useRequestStatus } from '@/shared/hooks/useRequestStatus';
import { CryptoLink } from './components/CryptoLink';
import { tabHeader, TabsTypes, tabToImageMap, tabToQueryKeyMap } from './GamePage.const';

import './GamePage.scss';

export interface CryptoData {
	name: string;
	bettingAddress: string;
}

export const GamePage = () => {
	const [activeTab, setActiveTab] = useState(TabsTypes.FINANCE);
	const [ruffles, setRuffles] = useState<CryptoData[]>([]);

	const { isFetching, setFetching, setSuccess, setFail } = useRequestStatus();
	const { client } = useWallet();

	const isCryptoRuffle =
		(betting: CryptoData | undefined): betting is CryptoData => betting !== undefined && !betting.name.includes('USDT');

	useEffect(() => {
		fetchData(tabToQueryKeyMap[activeTab]);
	}, [activeTab]);	

	const fetchData = async (typeQueryKey: string) => {
		setFetching();

		try {
			if (client == null) {
				throw new Error('Client is not initialized');
			}

			const bettings: ProgramAccount[] = await client.findBettingsFiltered(
				new web3.PublicKey(import.meta.env.VITE_MANAGER_PUBLIC_KEY),
				undefined,
				undefined,
				typeQueryKey
			);

			const currentTime = Date.now();
			const ruffles = bettings
				.map((betting: ProgramAccount) => {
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
				.filter(isCryptoRuffle);

			setRuffles(ruffles);
			setSuccess();
		} catch (err) {
			setFail();

			console.error(err);
		}
	};

	const renderContent = useCallback((isFetching: boolean) => {
		if (isFetching) {
			return (
				<>
					<CryptoLink.Skeleton className="game-page__link" hasIcon={activeTab === TabsTypes.FINANCE} />
					<CryptoLink.Skeleton className="game-page__link" hasIcon={activeTab === TabsTypes.FINANCE} />
				</>
			);
		}

		return ruffles && ruffles.map((data) => (
			<CryptoLink
				key={data.bettingAddress}
				className="game-page__link"
				title={data.name}
				to={getRoute(Routes.CRYPTO, data.bettingAddress)}
				icon={activeTab === TabsTypes.FINANCE ? <img src="/coin.png" alt="" /> : void 0}
			/>
		));
	}, [ruffles, activeTab]);

	return (
		<Page>
			<Tabs 
				className="game-page"
				tabListClassName="game-page__tabs"
				tabHeader={tabHeader}
				onChange={(index: number) => setActiveTab(tabHeader[index])}
			>
				<div className="game-page__tab">
					<img className="game-page__tab-image" src={tabToImageMap[activeTab]} />
					<Card strategy='max-height' className="game-page__tab-card">
						<div className='game-page__tab-card-inner'>
							{renderContent(isFetching)}
						</div>
					</Card>
				</div>
			</Tabs>
		</Page>
	);
};
