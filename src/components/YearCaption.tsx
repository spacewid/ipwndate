import React from "react";

export const YearCaption = ({
  mode,
  fnsUtils, 
  handleYearsMode, 
  // currentDate, 
  yearsModeOffset,
  innerDate,
}) => {
  return (
    // FIXME: переименовать в caption или еще проще
    <div className="yearTitle">
      {/* FIXME: переименовать хендлер */}
      <button type="button" onClick={handleYearsMode}>
        {
          mode === ''
          ? fnsUtils.format(innerDate, 'yyyy', {
          
          })
          : (
            fnsUtils.format(yearsModeOffset.firstYearOffset, 'yyyy')
            -
            fnsUtils.format(yearsModeOffset.lastYearOffset, 'yyyy')
          )
        }
      </button>
    </div>
  )
}
