import React, { type FC } from 'react';
import clsx from 'clsx';

import './Typography.scss';

interface TypographyProps {
	variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'p' | 'ul' | 'ol' | 'b';
	style?: TypographyProps['variant'],
	children: React.ReactNode;
	className?: string;
}

export const Typography: FC<TypographyProps> = ({
	variant = 'p',
	style = variant,
	children,
	className,
	...props
}) => {
	const Component = variant;

	return (
		<Component className={clsx(`typography typography--${style}`, className)} {...props}>
			{children}
		</Component>
	);
};