import React, { Dispatch, SetStateAction } from 'react';
import fnsUtils from '../utils/fns';
import { MonthConstants, dateToIso, combinedDateAndTime, isToday, isSameDay } from '../utils/date';
import { CSS_CLASSES } from '../constants/calendar';

interface MonthProps {
  innerDate: Date,
  selectDay: (arg0: Date) => void; // Новое действие для выбора дня
  setActiveIndex: Dispatch<SetStateAction<number>>;
  withTime?: boolean;
  hasUserChosenTime?: boolean;
  userChosenTime?: Date;
  setHasUserChosenTime: (arg0: boolean) => void;
  setUserChosenTime: (arg0: Date) => void;
  selectedDate: Date;
}

export default (props: MonthProps) => {
  const {
    innerDate,
    selectDay, // Новое действие
    setActiveIndex,
    withTime = false,
    hasUserChosenTime,
    userChosenTime,
    setHasUserChosenTime,
    setUserChosenTime,
    selectedDate,
  } = props;

  const handleDaySelect = (day: Date, index: number) => {
    // ИСПРАВЛЕНИЕ БАГА: сначала проверить, потом сбросить
    const shouldPreserveTime = withTime && hasUserChosenTime;
    
    if (shouldPreserveTime && userChosenTime) {
      const combinedDate = combinedDateAndTime(day, userChosenTime);
      selectDay(combinedDate); // Используем новое действие - ОБНОВЛЯЕТ DateInput
      // НЕ сбрасываем флаги времени - время сохраняется
    } else {
      selectDay(day); // Используем новое действие - ОБНОВЛЯЕТ DateInput
      // Сбрасываем флаги времени только если время НЕ сохранялось
      setHasUserChosenTime(false);
      setUserChosenTime(null);
    }
    
    setActiveIndex(index);
  }

  const {
    daysInMonth,
    startOffset,
    endOffset
  } = MonthConstants(innerDate);

  const emptyDaysStart = Array.from({ length: startOffset }, (_, i) => (
    <div key={`empty-start-${i}`} className={CSS_CLASSES.EMPTY + ' earlier'} />
  ));

  const emptyDaysEnd = Array.from({ length: endOffset }, (_, i) => (
    <div key={`empty-end-${i}`} className={'later ' + CSS_CLASSES.EMPTY} />
  ));

  const dayInteractive = (day) => {
    let classes = CSS_CLASSES.DAY_ITEM;

    if (isToday(day)) classes += ' ' + CSS_CLASSES.TODAY + ' ' + CSS_CLASSES.ACTIVE;
    if (selectedDate && isSameDay(day, selectedDate)) {
      classes += ' ' + CSS_CLASSES.ACTIVE;
    }
    if (fnsUtils.isWeekend(day)) {
      classes += ' ' + 'weekend';
    }
    
    return classes
  }

  return (
    <div className="month">
      {emptyDaysStart.concat(
        daysInMonth.map((day: Date, index:number) => {
          return (
            <button
              type="button"
              key={dateToIso(day)}
              className={`day item ${dayInteractive(day)}`}
              onClick={() => {
                handleDaySelect(day, index);
              }}
            >
              <span>{fnsUtils.format(day, 'd')}</span>
            </button>
          )
        }),
        <div key="emptyDay" className="empty later day "><span>{emptyDaysEnd}</span></div>
      )}
    </div>
  );
};
