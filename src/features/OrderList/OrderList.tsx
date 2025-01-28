import type { FC } from 'react';
import { getRoute } from '@/navigation/routes';
import { Routes } from '@/navigation/const';
import { Order } from './components/Order';
import { Variants } from './components/Order/Order';

import './OrderList.scss';

export interface OrderListItem {
	name: string;
	coll: string;
	time: string;
	content: string;
	value: number;
	result: 'Lost' | 'Won' | 'Draw' | 'In Progress';
}

interface OrderListProps {
	data?: OrderListItem[];
}

const resultToSlugMap: Record<OrderListItem['result'], string> = {
	'Lost': 'lost',
	'Won': 'won',
	'Draw': 'draw',
	'In Progress': 'in-progress'
};

const resultToVariantMap: Record<OrderListItem['result'], Variants> = {
	'Lost': Variants.LOST,
	'Won': Variants.WON,
	'Draw': Variants.DRAW,
	'In Progress': Variants.IN_PROGRESS
};

export const OrderList: FC<OrderListProps> = ({ data }) => {
	if (data == null || data.length === 0) {
		return null;
	}

	const getContentText = (result: OrderListItem['result']) => {
		switch (result) {
			case 'Lost':
			case 'Won':
				return result;
			default:
				return;
		}
	};

	return (
		<div className="order-list">
			{data.map((item) => {
				const isInProcess = item.result === 'In Progress';

				return (
					<Order
						key={item.time}
						headerInfo={[item.name, <span>{item.coll}</span>, item.time]}
						variant={resultToVariantMap[item.result]}
						to={isInProcess ? void 0 : getRoute(Routes.RESULT, resultToSlugMap[item.result])}
						buttonText="More"
						buttonProps={{
							onClick: () => void 0
						}}
					>
						{getContentText(item.result) ?? item.content}
					</Order>
				);
			})}
		</div>
	);
};
