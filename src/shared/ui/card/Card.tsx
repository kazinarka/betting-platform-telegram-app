import clsx from 'clsx';
import type { PropsWithChildren, FC } from 'react';

import './Card.scss';

type CardHeaderProps = PropsWithChildren<object>

const CardHeader: FC<CardHeaderProps> = ({ children }) => (
	<div className="card__header">{children}</div>
);

export type CardProps = PropsWithChildren<{
	strategy: 'max-height' | 'min-height';
	className?: string;
}>

const Card: FC<CardProps> = ({
	children,
	strategy,
	className,
	...props
}) => {
	return (
		<div className={clsx('card', `card--strategy--${strategy}`, className)} {...props}>
			{children}
		</div>
	);
};

const CardComponents = Object.assign(Card, {
	Header: CardHeader
});

export { CardComponents as Card };
