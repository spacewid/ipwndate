import React, { ReactNode } from 'react';

import { Modes } from '../utils/date';
import MonthsMode from './MonthsMode';
import YearsMode from './YearsMode';

interface ModeProps {
  children: ReactNode;
  viewMode: keyof typeof Modes;
  innerDate: Date;
  selectedDate: Date;
  innerYear: number;
  setViewMode: (arg0: string) => void;
  setInnerDate: (arg0: Date) => void;
  setInnerYear: (arg0: number) => void;
}

export default (props: ModeProps) => {
  const {
    viewMode,
    children,
    innerDate,
    selectedDate,
    innerYear,
    setViewMode,
    setInnerDate,
    setInnerYear,
  } = props;
  
  switch (viewMode) {
    case Modes.months:
      return (
        <MonthsMode 
          innerDate={innerDate}
          setInnerDate={setInnerDate}
          setViewMode={setViewMode}
        />
      )
    case Modes.years:
      return (
        <YearsMode 
          innerDate={innerDate}
          innerYear={innerYear}
          setInnerDate={setInnerDate}
          setViewMode={setViewMode}
          setInnerYear={setInnerYear}
        />
      )
    default:
      return children;
  }
}
