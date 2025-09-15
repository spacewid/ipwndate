import React, { useRef, useEffect } from "react";
import fnsUtils from "../utils/fns";
import { combinedDateAndTime, formatTimeForDisplay } from "../utils/date";
import { TIME_INTERVAL_MINUTES } from "../constants/calendar";

interface TimeProps {
  innerDate: Date;
  selectTime: (arg0: Date) => void; // Новое действие для выбора времени
  setHasUserChosenTime: (arg0: boolean) => void;
  setUserChosenTime: (arg0: Date) => void;
  hasUserChosenTime: boolean; // Флаг выбранного времени
  userChosenTime: Date | null; // Выбранное время
  selectedDate: Date;
  defaultPeriod?: boolean;
}

const Time = (props: TimeProps) => {
  const {
    innerDate,
    selectTime, // Новое действие
    setHasUserChosenTime,
    setUserChosenTime,
    hasUserChosenTime, // Флаг выбранного времени
    userChosenTime, // Выбранное время
    selectedDate,
    defaultPeriod,
  } = props;

  const timeListRef = useRef<HTMLUListElement>(null);

  // Функция для автоподскрола к выбранному времени
  const scrollToSelectedTime = () => {
    if (!timeListRef.current || !hasUserChosenTime || !userChosenTime) {
      return;
    }

    const timeOptions = generateTimeOptions();
    const selectedIndex = timeOptions.findIndex(time => {
      const timeHours = fnsUtils.getHours(time);
      const timeMinutes = fnsUtils.getMinutes(time);
      const chosenHours = fnsUtils.getHours(userChosenTime);
      const chosenMinutes = fnsUtils.getMinutes(userChosenTime);
      
      return timeHours === chosenHours && timeMinutes === chosenMinutes;
    });

    if (selectedIndex !== -1) {
      const listElement = timeListRef.current;
      const selectedElement = listElement.children[selectedIndex] as HTMLElement;
      
      if (selectedElement) {
        // Центрируем выбранный элемент
        selectedElement.scrollIntoView({
          behavior: "instant",
          block: 'center',
          inline: 'center'
        });
      }
    }
  };

  const getTimeFormat = (): number => {
    const testDate = new Date(2023, 0, 1, 13, 0, 0);
    const formatted = fnsUtils.format(testDate, 'HH:mm');

    if (formatted === '13:00') {
      return 24;
    }
    return 12;
  }

  const generateTimeOptions = (): Date[] => {
    const hoursInDay = getTimeFormat();
    const minutesInDay = 60 * hoursInDay;
    const intervalsCount = minutesInDay / TIME_INTERVAL_MINUTES;

    const baseTime = fnsUtils.startOfToday();
    const times = [];

    for (let i = 0; i < intervalsCount; i++) {
      const currentTime = fnsUtils.addMinutes(baseTime, i * TIME_INTERVAL_MINUTES);
      times.push(currentTime);
    }

    return times;
  }

  const handleTimeSelect = (e: React.MouseEvent, time: Date) => {    
    setHasUserChosenTime(true);
    setUserChosenTime(time);

    const combinedDate = combinedDateAndTime(innerDate, time);
    selectTime(combinedDate); // Используем новое действие - НЕ обновляет DateInput
  }

  // Функция для проверки, выбрано ли время
  const isTimeSelected = (time: Date): boolean => {
    if (!hasUserChosenTime || !userChosenTime) {
      return false;
    }
    
    // Сравниваем часы и минуты
    const timeHours = fnsUtils.getHours(time);
    const timeMinutes = fnsUtils.getMinutes(time);
    const chosenHours = fnsUtils.getHours(userChosenTime);
    const chosenMinutes = fnsUtils.getMinutes(userChosenTime);
    
    return timeHours === chosenHours && timeMinutes === chosenMinutes;
  }

  // Функция для получения классов времени
  const getTimeClasses = (time: Date): string => {
    let classes = '';
    
    if (defaultPeriod && isTimeSelected(time)) {
      classes += ' selected';
    }
    
    return classes;
  }

  const timeOptions = generateTimeOptions();

  // Автоподскрол при инициализации, если есть выбранное время
  useEffect(() => {
    if (hasUserChosenTime && userChosenTime) {
      // Небольшая задержка для рендера DOM
      setTimeout(() => {
        scrollToSelectedTime();
      }, 100);
    }
  }, [hasUserChosenTime, userChosenTime]);
 
  return (
    <div className="time">
      <span className="caption">Время</span>
      <ul ref={timeListRef}>
        {timeOptions.map((time, index) => {
          return (
            <li 
              key={index}
              className={getTimeClasses(time)}
              onClick={(ev) => {
                handleTimeSelect(ev, time);
              }}
            >
              {formatTimeForDisplay(time)}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Time;