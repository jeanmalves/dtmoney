
import ReactSelect, { SingleValue, StylesConfig } from 'react-select';
import { useTheme } from 'styled-components';

interface SelectOption {
  value: number;
  label: string;
}

interface SelectProps {
  options: SelectOption[];
  placeholder: string;
  onSelectedOption: (option: SingleValue<SelectOption>) => void;
  noOptionsFoundMessage: string;
  value?: SelectOption | null;
}
export function Select({ options, placeholder, onSelectedOption, noOptionsFoundMessage, value }: SelectProps) {
  const theme = useTheme();

  // Custom styles for each part of the ReactSelect component
  const customStyles: StylesConfig<SelectOption, false> = {
    // Styles for the main control (input box)
    control: (provided, state) => ({
      ...provided,
      display: 'flex',
      width: '100%',
      padding: '0.5rem',
      alignItems: 'center',
      borderRadius: '6px',
      border: '0',
      background: theme['gray-900'],
      fontWeight: 400,
      fontSize: '1rem',
      color: theme['gray-300'],
      // Box shadow for focus state
      boxShadow: state.isFocused ? `0 0 0 2px ${theme['green-500']}` : 'none',
      minHeight: 'unset',
    }),
    // Styles for each option in the dropdown menu
    option: (provided, { isDisabled, isFocused, isSelected }) => ({
      ...provided,
      backgroundColor: isSelected
        ? theme['green-700']
        : isFocused
          ? theme['gray-800']
          : theme['gray-900'],
      color: isDisabled
        ? theme['gray-500']
        : isSelected
          ? theme.white
          : theme['gray-300'],
      cursor: isDisabled ? 'not-allowed' : 'pointer',
    }),
    // Styles for the selected value shown in the control
    singleValue: (provided) => ({
      ...provided,
      color: theme['gray-100'],
    }),
    // Styles for the dropdown menu container
    menu: (provided) => ({
      ...provided,
      background: theme['gray-900'],
      borderRadius: '6px',
      marginTop: 4,
      zIndex: 10,
    }),
    // Styles for the placeholder text
    placeholder: (provided) => ({
      ...provided,
      color: theme['gray-500'],
    }),
    // Styles for the input text (when typing)
    input: (provided) => ({
      ...provided,
      color: theme['gray-100'],
    }),
    // Styles for the dropdown indicator (arrow)
    dropdownIndicator: (provided, state) => ({
      ...provided,
      color: state.isFocused ? theme['green-500'] : theme['gray-400'],
      '&:hover': {
        color: theme['green-500'],
      },
    }),
    // Styles for the vertical separator between indicators
    indicatorSeparator: (provided) => ({
      ...provided,
      background: theme['gray-700'],
    }),
    // Styles for the clear (X) indicator
    clearIndicator: (provided) => ({
      ...provided,
      color: theme['red-300'],
      '&:hover': {
        color: theme['red-500'],
      },
    }),
    // Styles for the menu list (container for options)
    menuList: (provided) => ({
      ...provided,
      padding: 0,
    }),
  };

  return (
    <ReactSelect
      placeholder={placeholder}
      onChange={onSelectedOption}
      options={options}
      value={value ?? null}
      noOptionsMessage={() => noOptionsFoundMessage}
      styles={customStyles}
      theme={(selectTheme) => ({
        ...selectTheme,
        colors: {
          ...selectTheme.colors,
          primary: theme['green-500'],
          primary25: theme['gray-800'],
          primary50: theme['gray-700'],
          neutral0: theme['gray-900'],
          neutral20: theme['gray-700'],
          neutral30: theme['gray-700'],
          neutral80: theme['gray-100'],
        },
      })}
    />
  )
}