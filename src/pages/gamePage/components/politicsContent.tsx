import { Card } from '@/shared/ui/card';
import { getRoute } from '@/navigation/routes';
import { Routes } from '@/navigation/const';
import { Order } from '@/features/OrderList/components/Order';

import './style.scss';

export const PoliticsContent = () => {
	return (
		<div className="game-page-tab">
			<img className="game-page-tab__image" src="/megaphone.png" />
			<Card strategy='max-height' className="game-page-tab__card">
				<div className="game-page-tab__orders">
					<Order
						headerInfo={['USA Presidential election', <span>04.05</span>]}
						footerInfo={['Trump: 225 votes', 'Harris: 48 votes']}
						buttonText="Vote"
						buttonProps={{
							onClick: () => void 0
						}}
						to={getRoute(Routes.CRYPTO, '123')}
					>
						Trump X Harris
					</Order>
				</div>
			</Card>
		</div>
	);
};