import React from 'react';

import fnsUtils from '../utils/fns';

export default (props: {
  resetToToday: () => void;
}) => {
  const {
    resetToToday,
  } = props;

  const date = fnsUtils.getDate(new Date());
  const month = fnsUtils.format(new Date(), 'MMMM');
  const year = fnsUtils.getYear(new Date());

  return (
    <div className="bottombar">
      <button
        type="button"
        onClick={() => {
          resetToToday();
        }}
      >
        сегодня {date} {month}, {year}
      </button>
    </div>
  );
};
