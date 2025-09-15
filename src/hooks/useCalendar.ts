import { useState, useMemo } from "react";
import type { CalendarState, CalendarActions, ViewMode } from "../types/calendar";
import { formatDateForDisplay, handleDateError } from "../utils/date";
import fnsUtils from "../utils/fns";

export const useCalendar = (initialDate?: Date, withTime?: boolean, onChange?: (date: string) => void, initialHasTime?: boolean) => {
  const getInitialDate = (): Date => {
    if (initialDate) {
      return initialDate;
    }

    return new Date();
  };

  // Функция для проверки, находимся ли в дефолтном периоде
  const checkIsDefaultPeriod = (date: Date, viewMode: ViewMode, innerDate: Date = null): boolean => {
    const today = new Date();
    
    if (viewMode === 'days') {
      // Для режима дней - проверяем месяц и год
      return fnsUtils.isSameMonth(date, today) && fnsUtils.isSameYear(date, today);
    } else if (viewMode === 'months') {
      // Для режима месяцев - проверяем год
      return fnsUtils.isSameYear(date, today);
    } else if (viewMode === 'years') {
      // Для режима лет - всегда true (показываем все годы)
      return fnsUtils.isSameMonth(date, innerDate) && fnsUtils.isSameYear(date, innerDate);
    }
    
    return false;
  };

  const [state, setState] = useState<CalendarState>({
    viewMode: 'days',
    isOpen: false,
    innerDate: getInitialDate(),
    hasUserChosenTime: initialHasTime || false, // Устанавливаем флаг времени из парсинга
    userChosenTime: getInitialDate(),
    selectedDate: getInitialDate(), // Начальное значение - пустое
    defaultPeriod: true, // Начинаем в дефолтном периоде
    innerYear: fnsUtils.getYear(getInitialDate()),
  });

  const actions: CalendarActions = useMemo(() => ({
    // НОВЫЕ ДЕЙСТВИЯ - с разной логикой обновления DateInput
    
    // Выбор дня - ОБНОВЛЯЕТ DateInput
    selectDay: (date: Date) => {
      try {
        setState(prev => {
          const newState = {
            ...prev, 
            innerDate: date, 
            hasUserChosenTime: false, 
            userChosenTime: null,
            selectedDate: date // Обновляем selectedDate для DateInput
          };

          if (onChange) {
            const formattedValue = formatDateForDisplay(date, withTime || false, false);
            onChange(formattedValue);
          }
          
          return newState;
        });
      } catch (error) {
        handleDateError(error as Error);
      }
    },
    setInnerYear: (year) => {
      try {
        setState(prev => ({
          ...prev, 
          innerYear: year
        }));
        // НЕ вызываем onChange - не обновляем внешний DateInput
      } catch (error) {
        handleDateError(error as Error);
      }
    },
    // Выбор времени - обновляет selectedDate, но НЕ вызывает onChange
    selectTime: (date: Date) => {
      try {
        setState(prev => ({
          ...prev, 
          innerDate: date,
          hasUserChosenTime: true,
          selectedDate: date // Обновляем selectedDate для отображения времени
        }));
        // НЕ вызываем onChange - не обновляем внешний DateInput
      } catch (error) {
        handleDateError(error as Error);
      }
    },
    resetToToday: () => {
      try {
        setState(prev => {
          delete prev.activeDay;

          return {
            ...prev,
            viewMode: 'days',
            innerDate: new Date(), 
            hasUserChosenTime: false, 
            userChosenTime: null,
            selectedDate: null, // НЕ обновляем selectedDate,
          }
        });
        // НЕ вызываем onChange - не обновляем DateInput
      } catch (error) {
        handleDateError(error as Error);
      }
    },
    // Навигация - НЕ обновляет DateInput, НЕ сбрасывает время, проверяет дефолтный период
    navigateToDate: (date: Date) => {
      try {
        setState(prev => {
          const isDefaultPeriod = checkIsDefaultPeriod(date, prev.viewMode, initialDate);

          return {
            ...prev, 
            innerDate: date, 
            // НЕ сбрасываем hasUserChosenTime и userChosenTime
            selectedDate: prev.selectedDate, // НЕ обновляем selectedDate,
            defaultPeriod: isDefaultPeriod // Обновляем флаг дефолтного периода
          };
        });
        // НЕ вызываем onChange - не обновляем DateInput
      } catch (error) {
        handleDateError(error as Error);
      }
    },
    
    // СТАРЫЕ ДЕЙСТВИЯ (для обратной совместимости)
    setInnerDate: (date: Date) => {
      try {
        setState(prev => {
          const newState = {
            ...prev, 
            innerDate: date, 
            hasUserChosenTime: false, 
            userChosenTime: null
          };

          if (onChange) {
            const formattedValue = formatDateForDisplay(date, withTime || false, false);
            onChange(formattedValue);
          }
          
          return newState;
        });
      } catch (error) {
        handleDateError(error as Error);
      }
    },
    
    setInnerDateWithTime: (date: Date) => {
      try {
        setState(prev => ({
          ...prev, 
          innerDate: date,
          hasUserChosenTime: true
        }));
        
        if (onChange) {
          const formattedValue = formatDateForDisplay(date, withTime || false, true);
          onChange(formattedValue);
        }
      } catch (error) {
        handleDateError(error as Error);
      }
    },
    
    setHasUserChosenTime: (flag: boolean) => {
      setState(prev => ({...prev, hasUserChosenTime: flag}));
    },
    
    setUserChosenTime: (time: Date) => {
      setState(prev => ({...prev, userChosenTime: time}));
    },
    
    setViewMode: (mode: ViewMode) => {
      setState(prev => {
        const isDefaultPeriod = checkIsDefaultPeriod(prev.innerDate, mode);
        
        return { 
          ...prev, 
          viewMode: mode,
          defaultPeriod: isDefaultPeriod
        };
      });
    },
    
    setActiveIndex: (dayIndex: number) => {
      setState(prev => ({...prev, activeDay: dayIndex}));
    },
  }), [onChange, withTime]);

  return { state, actions };
};