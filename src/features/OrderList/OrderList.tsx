import type { FC } from 'react';
import { getRoute } from '@/navigation/routes';
import { Routes } from '@/navigation/const';
import { Order } from './components/Order';
import { Variants } from './components/Order/Order';
import { BettingResultTypes, formatBettingResult } from '@/helpers/betting';

import './OrderList.scss';

export interface OrderListItem {
	token: string;
	name: string;
	coll: string;
	time: string;
	content: string;
	value: number;
	result: BettingResultTypes;
}

interface OrderListProps {
	data?: OrderListItem[];
}

const resultToVariantMap: Record<OrderListItem['result'], Variants> = {
	[BettingResultTypes.LOST]: Variants.LOST,
	[BettingResultTypes.WON]: Variants.WON,
	[BettingResultTypes.DRAW]: Variants.DRAW,
	[BettingResultTypes.IN_PROGRESS]: Variants.IN_PROGRESS
};

const OrderListBase: FC<OrderListProps> = ({ data }) => {
	if (data == null || data.length === 0) {
		return null;
	}

	const getContentText = (result: OrderListItem['result']) => {
		switch (result) {
			case BettingResultTypes.LOST:
			case BettingResultTypes.WON:
			case BettingResultTypes.DRAW:
				return formatBettingResult(result);
			default:
				return;
		}
	};

	return (
		<div className="order-list">
			{data.map((item, index) => {
				const isInProcess = item.result === BettingResultTypes.IN_PROGRESS;

				return (
					<Order
						key={index}
						headerInfo={[item.name, <i key={2}>{item.coll}</i>, item.time]}
						variant={resultToVariantMap[item.result]}
						to={isInProcess ? void 0 : getRoute(Routes.RESULT, item.token)}
						// Временно отключаем 👇
						// buttonText="More"
						// buttonProps={{
						// 	onClick: () => void 0
						// }}
					>
						{getContentText(item.result) ?? item.content}
					</Order>
				);
			})}
		</div>
	);
};

const OrderListSkeleton = () => (
	<div className="order-list-skeleton">
		<Order.Skeleton />
		<Order.Skeleton />
		<Order.Skeleton />
	</div>
);

const OrderList = Object.assign(OrderListBase, {
	Skeleton: OrderListSkeleton
});

export { OrderList };