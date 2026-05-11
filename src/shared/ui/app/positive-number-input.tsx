import * as React from 'react';

import { Input } from '@/shared/ui/shadcn/input';

interface PositiveNumberInputProps
	extends Omit<
		React.ComponentPropsWithoutRef<typeof Input>,
		'type' | 'inputMode' | 'value' | 'onChange'
	> {
	value?: number;
	onChange?: (value: number) => void;
	step?: number | string;
	min?: number | string;
}

export const PositiveNumberInput = React.forwardRef<HTMLInputElement, PositiveNumberInputProps>(
	({ value = 0, onChange, step = '0.01', min = '0', ...props }, ref) => {
		return (
			<Input
				ref={ref}
				{...props}
				type="number"
				inputMode="decimal"
				step={step}
				min={min}
				value={value === 0 ? '' : value}
				onChange={(event) => {
					const inputValue = event.target.value;

					onChange?.(inputValue === '' ? 0 : Number(inputValue));
				}}
			/>
		);
	},
);

PositiveNumberInput.displayName = 'PositiveNumberInput';
