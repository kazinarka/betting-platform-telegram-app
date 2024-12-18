import clsx from "clsx";
import "./Button.scss";
import { Button as ButtonWrapper } from '@headlessui/react';

interface IPropsButton {
    children: React.ReactNode;
    theme?: 'primary' | 'secondary' | 'tertiary';
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
    className?: string;
    onClick?: () => void;
}

export const Button = ({
    children,
    disabled = false,
    theme = 'primary',
    type = 'button',
    className,
    onClick
}:IPropsButton) => {
    return (
        <ButtonWrapper
            type={type}
            as="button"
            onClick={onClick}
            disabled={disabled}
            className={clsx('button',`button--${theme}`,
                className,
                { 
                    'button--disabled': disabled 
                }
            )}
        >
            {children}
        </ButtonWrapper>
    )
}