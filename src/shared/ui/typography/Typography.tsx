import React, { type FC } from 'react';
import clsx from 'clsx';

import './Typography.scss';

interface TypographyProps {
	variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'p' | 'ul' | 'ol' | 'b';
	children: React.ReactNode;
	className?: string;
}

export const Typography: FC<TypographyProps> = ({
	variant = 'p',
	children,
	className,
	...props
}) => {
	const Component = variant;

	return (
		<Component className={clsx(`typography typography--${variant}`, className)} {...props}>
			{children}
		</Component>
	);
};