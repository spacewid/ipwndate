import React from 'react';

import { ru } from 'date-fns/locale';

import { YearCaption } from './YearCaption';
import {yearsModeOffset} from '../utils/date';
import { Modes } from '../utils/date';

import fnsUtils from '../utils/fns';

import nextPeriod from './static/nextPeriod';
import prevPeriod from './static/prevPeriod';

export default (props: {
  viewMode: keyof typeof Modes,
  innerDate: Date,
  setViewMode: (arg0: keyof typeof Modes) => void,
  navigateToDate: (arg0: Date) => void, // Новое действие для навигации
}) => {
  const {
    viewMode,
    innerDate,
    navigateToDate, // Новое действие
    setViewMode,
  } = props;

  const newDate = (offset = 1) => {
     console.log('innerDate:', innerDate);
    console.log('isValid:', !isNaN(innerDate.getTime()));
    const result = fnsUtils.addYears(innerDate, offset);
    console.log('result:', result);
    return result;
  }

  const newMonthDate = (offset = 1) => {
    const result = fnsUtils.addMonths(innerDate, offset);

    return result;
  }

  const nextPeriodHandler = () => {
    if (viewMode === Modes.months) {
      navigateToDate(newDate(1)) // Используем новое действие - НЕ обновляет DateInput
    } else if (viewMode === 'years') {
      navigateToDate(newDate(12)) // Используем новое действие - НЕ обновляет DateInput
    } else {
      navigateToDate(newMonthDate(1)) // Используем новое действие - НЕ обновляет DateInput
    }
  };
  const prevPeriodHandler = () => {
    if (viewMode === Modes.months) {
      navigateToDate(newDate(-1)) // Используем новое действие - НЕ обновляет DateInput
    } else if (viewMode === 'years') {
      navigateToDate(newDate(-12)) // Используем новое действие - НЕ обновляет DateInput
    } else {
      navigateToDate(newMonthDate(-1)) // Используем новое действие - НЕ обновляет DateInput
    }
  };

  const handleMonthsMode = () => {
    setViewMode(Modes.months);

  };
  const handleYearsMode = () => {
    setViewMode(Modes.years)
  };

  return (
    <div className="topbar">
      <div className="monthTitle">
        <button type="button" onClick={handleMonthsMode}>
          {fnsUtils.format(innerDate, 'LLLL', {
            // locale: ru
          })}
        </button>
      </div>
      {/* TODO: вариативность года, в зависимости от mode календаря */}
      <YearCaption 
        fnsUtils={fnsUtils}
        handleYearsMode={handleYearsMode}
        mode=""
        // currentDate={currentDate}
        innerDate={innerDate}
        yearsModeOffset={yearsModeOffset}
      />
      <div className="actions">
        <button
          type="button"
          onClick={prevPeriodHandler}
        >
          {prevPeriod}
        </button>
        <button
          type="button"
          onClick={nextPeriodHandler}
        >
          {nextPeriod}
        </button>
      </div>
    </div>
  );
};
