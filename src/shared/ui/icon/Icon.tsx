import clsx from 'clsx';
import { ReactSVG as SVG } from 'react-svg';
import type { FC } from 'react';

import './Icon.scss';

interface IconProps {
	src: string;
	className?: string;
	size?: number | string;
	fill?: string; // Цвет заливки
	stroke?: string;  // Цвет обводки
	onClick?: VoidFunction;
}

export const Icon: FC<IconProps> = ({ 
	src, 
	className, 
	size = 24, 
	fill = '',
	stroke,
	onClick
}) => {
	return (
		<SVG  
			className={clsx('icon', className)} 
			src={src}
			width={size}
			height={size}
			onClick={onClick}
			beforeInjection={(svg) => {
				svg.setAttribute('width', `${size}`);
				svg.setAttribute('height', `${size}`);

				if (fill) {
					svg.querySelectorAll('path').forEach((path) => {
						path.setAttribute('fill', fill);
					});
				}

				if (stroke) {
					svg.querySelectorAll('path').forEach((path) => {
						path.setAttribute('stroke', stroke);
					});
				}
			}}
		/>
	);
};