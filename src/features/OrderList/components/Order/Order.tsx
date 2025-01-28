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
};

export interface OrderProps {
	children: ReactNode;
	headerInfo: (string | ReactNode)[];
	footerInfo?: [string | ReactNode, string | ReactNode];
	buttonProps: Pick<ButtonProps, 'onClick' | 'theme' | 'disabled'>;
	buttonText: string;
	variant?: Variants;
	to?: LinkProps['to'];
	className?: string;
}

export const Order: FC<OrderProps> = ({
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
			<Button className="order-card__more" size='small' theme='light' {...buttonProps}>{buttonText}</Button>
			<Typography className="order-card__header">
				{
					headerInfo.map((info, index) => (
						<>
							{index > 0 && <div>|</div>}
							{info}
						</>
					))
				}
			</Typography>
			{
				to == null
					? (
						<div className="order-card__content">
							<Typography variant="h2">{children}</Typography>
						</div>
					)
					: (
						<Link className="order-card__content" to={to}>
							<Typography variant="h2">{children}</Typography>
						</Link>
					)
			}
			{
				footerInfo && (
					<Typography className="order-card__footer">
						{
							footerInfo.map((info) => (
								<span>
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
