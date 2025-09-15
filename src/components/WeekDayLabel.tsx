import React from "react";

import fnsUtils from '../utils/fns';

export default (props: {
  // currentDate: Date
}) => {
  const {
    // currentDate,
  } = props;

  const formatWeekday = (day: Date) => {
    return fnsUtils.format(day, 'EEEEEE');
  };

  const startOfWeek = fnsUtils.startOfWeek(new Date(), {
    weekStartsOn: 1
  });
  const dayNames: React.ReactNode[] = [];

  return (
    <div className="week">
      {dayNames.concat(
        [0, 1, 2, 3, 4, 5, 6].map(offset => {
          const day = fnsUtils.addDays(startOfWeek, offset);
          const weekDayName = formatWeekday(day);

          return (
            <div key={offset} className="weekName" aria-label={fnsUtils.format(day, 'EEEE')}>
              <span>{weekDayName}</span>
            </div>
          );
        })
      )}
    </div>
  );
};
