import React from "react";

import { ru } from 'date-fns/locale';

import fnsUtils from '../utils/fns';

interface MonthsModeProps {
  setViewMode: (arg0: string) => void;
  setInnerDate: (arg0: Date) => void;
  innerDate: Date;
}

export default (props: MonthsModeProps) => {
  const {
    innerDate,
    setViewMode,
    setInnerDate,
  } = props;

  const yearStart = fnsUtils.startOfYear(innerDate);

  const months = Array(12).fill(null);

  /* FIXME: совершенно нечитабельные имена переменных */
  const handleMonthClick = (month) => {
    const monthPosition = fnsUtils.getMonth(month);
    const newMonth = fnsUtils.setMonth(innerDate, monthPosition);

    setInnerDate(newMonth);

    setViewMode('days');
  };

  return (
    <div className="mode mode_months overlay">
      <div className="months">
        {
          months.map((_, index) => {
            const month = fnsUtils.addMonths(yearStart, index);

            return (
              <button
                type="button"
                key={month.toISOString()}
                className={`month-name ${fnsUtils.getMonth(innerDate) === index ? 'active' : ''}`}
                onClick={() => {
                  handleMonthClick(month);
                }}
              >
                <span>{fnsUtils.format(month, 'LLL', { locale: ru })}</span>
              </button>
            );
          })
        }
      </div>
    </div>
  );
};
