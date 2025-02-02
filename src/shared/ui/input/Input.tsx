import clsx from 'clsx';
import IMask from 'imask';
import {
	useEffect,
	useRef,
	useCallback,
	type ChangeEventHandler,
	type FC,
	type HTMLInputTypeAttribute
} from 'react';
import { useFormContext } from 'react-hook-form';
import { Input as CustomInput } from '@headlessui/react';

import './Input.scss';

interface InputProps<T extends HTMLElement = HTMLInputElement> {
	name: string;
	label?: string;
	type?: HTMLInputTypeAttribute;
	placeholder?: string;
	validation?: object;
	className?: string;
	maskOptions?: any;
	required?: boolean;
	disabled?: boolean;
	pattern?: string;
	value?: string;
	step?: number | string;
	min?: number | string; 
	max?: number | string; 
	onChange?: ChangeEventHandler<T>;
}

export const Input: FC<InputProps> = ({
	name,
	value,
	label,
	type = 'text',
	placeholder = '',
	validation = {},
	className = '',
	maskOptions,
	required = false,
	disabled,
	pattern,
	onChange,
	step,
	min,
	max,
	...rest
}) => {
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
				name={name}
				step={step}
				min={min}
				max={max}
				onChange={onChange}
				value={value}
				type={type}
				required={required}
				pattern={pattern}
				placeholder={placeholder}
				disabled={disabled}
				className={clsx(
					'wrapper-input__input',
					{
						'wrapper-input__input--error': errors[name] 
					}
				)}
				{...rest}
			/>
			{errors[name] && (
				<span className="wrapper-input__error">
					Некорректный формат
				</span>
			)}
		</div>
	);
};