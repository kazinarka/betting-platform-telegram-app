import clsx from 'clsx';
import type { FC, PropsWithChildren } from 'react';

import './Box.scss';

export type BoxProps = PropsWithChildren<{
	className?: string;
}>

export const Box: FC<BoxProps> = ({ className, children }) => (
	<div className={clsx('box', className)}>{children}</div>
);
