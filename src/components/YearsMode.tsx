import React from "react";

import { ru } from 'date-fns/locale';
import fnsUtils from '../utils/fns';
import {yearsModeOffset} from '../utils/date';

interface YearsModeProps {
  innerDate: Date;
  innerYear: number;
  setViewMode: (arg0: string) => void;
  setInnerDate: (arg0: Date) => void;
  setInnerYear: (arg0: number) => void;
}

export default (props: YearsModeProps) => {
  const {
    innerDate,
    innerYear,
    setViewMode,
    setInnerDate,
    setInnerYear,
  } = props;

  const years = fnsUtils.eachYearOfInterval({
    start: yearsModeOffset(innerDate).firstYearOffset,
    end: yearsModeOffset(innerDate).lastYearOffset
  }).map(i => fnsUtils.getYear(i));

  const handleYearClick = (year) => {
    const newMonth = fnsUtils.setYear(innerDate, year);

    setInnerDate(newMonth);
    setInnerYear(year)
    setViewMode('days');
  };

  const activeYear = (year) => {
    const condition = year === innerYear ? 'active' : ''
    return condition;
  }

  return (
    <div className="mode mode_years overlay">
      <div className="years">
        {
          years.map((year) => {
            return (
              <button
                type="button"
                key={year}
                className={`year-name ${activeYear(year)}`}
                onClick={() => {
                  handleYearClick(year);
                }}
              >
                <span>
                  {year}
                </span>
              </button>
            );
          })
        }
      </div>
    </div>
  );
};
