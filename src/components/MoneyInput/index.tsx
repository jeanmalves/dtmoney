import { NumericFormat, NumericFormatProps } from 'react-number-format';

type MoneyInputProps = {
  value: number | undefined;
  onChange: (value: number | undefined) => void;
} & Omit<NumericFormatProps, 'value' | 'onValueChange'>;

export function MoneyInput({ value, onChange, ...props }: MoneyInputProps) {
  return (
    <NumericFormat
      value={value ?? undefined}
      onValueChange={({ floatValue }) => onChange(floatValue)}
      thousandSeparator="."
      decimalSeparator=","
      decimalScale={2}
      fixedDecimalScale
      allowNegative={false}
      prefix="R$ "
      placeholder="R$ 0,00"
      {...props}
    />
  );
}
