import clsx from 'clsx';
import type { FC, ReactNode } from 'react';
import { Link, LinkProps } from 'react-router-dom';
import { Button, ButtonProps } from '@/shared/ui/button';
import { Typography } from '@/shared/ui/typography';

import './Order.scss';

export const enum Variants {
	LOST = 'lost',
	WON = 'won',
	DRAW = 'draw',
	IN_PROGRESS = 'in-progress'
}

export interface OrderProps {
	children: ReactNode;
	headerInfo: (string | ReactNode)[];
	footerInfo?: [string | ReactNode, string | ReactNode];
	buttonProps?: Pick<ButtonProps, 'onClick' | 'theme' | 'disabled'>;
	buttonText?: string;
	variant?: Variants;
	to?: LinkProps['to'];
	className?: string;
}

const OrderBase: FC<OrderProps> = ({
	variant,
	className,
	children,
	headerInfo,
	footerInfo,
	to,
	buttonProps,
	buttonText
}) => {
	return (
		<section
			className={clsx('order-card', className, {
				'order-card--lost': variant === Variants.LOST,
				'order-card--won': variant === Variants.WON,
				'order-card--draw': variant === Variants.DRAW,
				'order-card--process': variant === Variants.IN_PROGRESS
			})}
		>
			{buttonText && (
				<Button className="order-card__more" size='small' theme='light' {...buttonProps}>{buttonText}</Button>
			)}
			<Typography className="order-card__header">
				{
					headerInfo.map((info, index) => (
						<>
							{index > 0 && <span>|</span>}
							{info}
						</>
					))
				}
			</Typography>
			{
				to == null
					? (
						<div className="order-card__content">
							<Typography style="h2" className="order-card__text">{children}</Typography>
						</div>
					)
					: (
						<Link className="order-card__content" to={to}>
							<Typography style="h2" className="order-card__text">{children}</Typography>
						</Link>
					)
			}
			{
				footerInfo && (
					<Typography className="order-card__footer">
						{
							footerInfo.map((info, index) => (
								<span key={index}>
									{info}
								</span>
							))
						}
					</Typography>
				)
			}
		</section>
	);
};

const OrderSkeleton: FC<{ className?: string }> = ({ className }) => (
	<div className={clsx('order-card-skeleton', className)}>
		<div className='order-card-skeleton__header' />
		<div className='order-card-skeleton__content' />
	</div>
);

const Order = Object.assign(OrderBase, {
	Skeleton: OrderSkeleton
});

export { Order };
