import React, { useState, useEffect, ChangeEvent } from "react";
import { validateDateInput } from "../utils/date";

interface DateInputProps {
  value: string;
  placeholder?: string;
  disabled?: boolean;
  onChange: (date: string) => void;
}

const DateInput = (props: DateInputProps) => {
  const {
    value,
    placeholder,
    onChange,
  } = props;

  const [rawValue, setRawValue] = useState(value);

  useEffect(() => {
    setRawValue(value);
  }, [value]);

  const handleChange = (ev: ChangeEvent<HTMLInputElement>) => {
    const newValue = ev.target.value;
    setRawValue(newValue);
    
    // ИСПРАВЛЕНИЕ БАГА: передаем новое значение, а не старое
    onChange(newValue);
  };

  return (
    <input 
      type="text" 
      value={rawValue}
      placeholder={placeholder}
      onChange={handleChange}
    />
  )
}

export default DateInput;