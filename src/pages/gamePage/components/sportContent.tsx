import { Card } from '@/shared/ui/card';
import { Order } from '@/features/OrderList/components/Order';
import { getRoute } from '@/navigation/routes';
import { Routes } from '@/navigation/const';

import './style.scss';

export const SportContent = () => {
	return (
		<div className="game-page-tab">
			<img className="game-page-tab__image" src="/ball.png" />
			<Card strategy='max-height' className="game-page-tab__card">
				<div className="game-page-tab__orders">
					<Order
						headerInfo={['Today', <span>19:30</span>, 'Динамо']}
						footerInfo={['Динамо: 225 votes', 'ЦСКА: 48 votes']}
						buttonText="КХЛ"
						buttonProps={{
							onClick: () => void 0
						}}
						to={getRoute(Routes.CRYPTO, '123')}
					>
						Динамо X ЦСКА
					</Order>
				</div>
			</Card>
		</div>
	);
};