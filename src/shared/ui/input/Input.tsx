import "./Input.scss";
import { useFormContext } from 'react-hook-form';
import { Input as CustomInput } from '@headlessui/react';
import clsx from 'clsx';
import IMask from 'imask';
import { useEffect, useRef, useCallback } from "react";

interface IPropsInput {
    name: string;
    label?: string;
    type?: string;
    placeholder?: string;
    validation?: object;
    className?: string;
    maskOptions?: any; // eslint-disable-next-line @typescript-eslint/no-explicit-any
    required?: boolean;
    pattern?: string;
    value?: string;
    step?: number | string;
    min?: number | string; 
    max?: number | string; 
    onChange?: (e?: any) => void; // eslint-disable-next-line @typescript-eslint/no-explicit-any
}

export const Input = ({
    name,
    value,
    label,
    type = 'text',
    placeholder = '',
    validation = {},
    className = '',
    maskOptions,
    required = false,
    pattern,
    onChange,
    step,
    min,
    max,
    ...rest
  }: IPropsInput) => {
    const { register, formState: { errors } } = useFormContext();
    const inputRef = useRef<HTMLInputElement | null>(null);

    const setInputRef = useCallback((element: HTMLInputElement | null) => {
        inputRef.current = element;
        if (element) {
            const registerRef = register(name, validation);
            registerRef.ref(element);
        }
    }, [register, name, validation]);

    useEffect(() => {
        if (inputRef.current && maskOptions) {
            const maskInstance = IMask(inputRef.current, maskOptions);
            return () => {
                maskInstance.destroy();
            };
        }
    }, [maskOptions]);

    return (
        <div className={clsx('wrapper-input', className)}>
            {label && <label htmlFor={name} className="wrapper-input__label">{label}</label>}
            <CustomInput
                ref={setInputRef}  // Используем callback ref
                as="input"
                id={name}
                step={step}
                min={min}
                max={max}
                onChange={onChange}
                value={value}
                type={type}
                required={required}
                pattern={pattern}
                placeholder={placeholder}
                className={clsx(
                    'input',
                    {
                        'input--error': errors[name] 
                    }
                )}
                {...rest}
            />
            {errors[name] && (
                <span className="input-error">
                    Некорректный формат
                </span>
            )}
        </div>
    );
}