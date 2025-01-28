import { Page } from '@/components/Page';
import { Tabs } from '@/shared/ui/tabs';
import { CryptoContent } from './components/CryptoContent';
import { SportContent } from './components/SportContent';
import { PoliticsContent } from './components/PoliticsContent';

import './GamePage.scss';

const tabHeader = ['Finance', 'Sport', 'Events'];

export const GamePage = () => {
	return (
		<Page>
			<Tabs 
				className="game-page"
				tabListClassName="game-page__tabs"
				tabHeader={tabHeader}
				tabContent={[<CryptoContent key="1" />, <SportContent key="2" />, <PoliticsContent key="3" />]}
			/>
		</Page>
	);
};
