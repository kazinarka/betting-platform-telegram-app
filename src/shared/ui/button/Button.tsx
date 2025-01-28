import clsx from 'clsx';
import type { PropsWithChildren, FC } from 'react';
import { Button as ButtonWrapper } from '@headlessui/react';

import './Button.scss';

export type ButtonProps = PropsWithChildren<{
	theme?: 'primary' | 'secondary' | 'tertiary' | 'light' | 'primary-light' | 'positive' | 'negative';
	type?: 'button' | 'submit' | 'reset';
	size?: 'small',
	disabled?: boolean;
	fullWidth?: boolean;
	className?: string;
	onClick?: VoidFunction;
}>

export const Button: FC<ButtonProps> = ({
	children,
	disabled = false,
	fullWidth,
	theme = 'primary',
	type = 'button',
	size,
	className,
	onClick
}) => {
	return (
		<ButtonWrapper
			type={type}
			as="button"
			onClick={onClick}
			disabled={disabled}
			className={clsx('button', `button--${theme}`,
				className,
				{ 
					'button--disabled': disabled,
					'button--full': fullWidth,
					'button--size--small': size === 'small'
				}
			)}
		>
			{children}
		</ButtonWrapper>
	);
};