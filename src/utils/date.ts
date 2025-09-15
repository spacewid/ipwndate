import fnsUtils from "../utils/fns";
import { DATE_FORMAT, DATETIME_FORMAT } from "../constants/calendar";

// Интерфейс для результата парсинга даты
export interface ParsedDateResult {
  date: Date;
  hasTime: boolean;
}

export enum Modes {
  months = 'months',
  days = 'days',
  years = 'years'
}

// === ФОРМАТИРОВАНИЕ ===
export const formatDateForDisplay = (date: Date, withTime: boolean, hasUserChosenTime: boolean): string => {
  if (!withTime) {
    return fnsUtils.format(date, DATE_FORMAT);
  }
  
  if (hasUserChosenTime) {
    return fnsUtils.format(date, DATETIME_FORMAT);
  }
  
  return fnsUtils.format(date, DATE_FORMAT);
};

export const formatTimeForDisplay = (time: Date): string => {
  return fnsUtils.format(time, 'p');
};

// === ВАЛИДАЦИЯ ===
export const isValidDate = (date: Date): boolean => {
  return !isNaN(date.getTime());
};

export const isToday = (date: Date): boolean => {
  return fnsUtils.isToday(date);
};

export const isSameDay = (date1: Date, date2: Date): boolean => {
  return fnsUtils.isSameDay(date1, date2);
};

// === ОБРАБОТКА ОШИБОК ===
export const handleDateError = (error: Error, fallbackDate: Date = new Date()): Date => {
  console.error('Date error:', error);
  return fallbackDate;
};

export const validateDateInput = (input: string): Date | null => {
  try {
    const date = new Date(input);
    if (isValidDate(date)) {
      return date;
    }
    return null;
  } catch {
    return null;
  }
};

// === ОБРАТНАЯ СОВМЕСТИМОСТЬ ===
export const formatDateToString = formatDateForDisplay;

/* FIXME: непонятные имена аргументов */
// const activeDayObserver = (date: Date, currentDate: Date): Nullable<Date> => {
export const activeDayObserver = (date: Date, currentDate: Date) => {
  const monthIndex = fnsUtils.getMonth(date);
  const currentMonthIndex = fnsUtils.getMonth(currentDate);

  if (monthIndex !== currentMonthIndex) return null;

  return fnsUtils.getDate(date) - 1; // TODO: проверить костыль, найти изящее решение
};

// FIXME: перенести тип
export const yearsModeOffset = (currentDate: Date): {firstYearOffset: Date, lastYearOffset: Date} => {
  return {
    firstYearOffset: fnsUtils.addYears(currentDate, -9),
    lastYearOffset: fnsUtils.addYears(currentDate, 2)
  };
};

export const MonthConstants = (currentDate: Date) => {
    const startOfMonth = fnsUtils.startOfMonth(currentDate);
    const endOfMonth = fnsUtils.endOfMonth(currentDate);
    const daysInMonth = fnsUtils.eachDayOfInterval({
      start: startOfMonth,
      end: endOfMonth
    });

    // TODO: перенести в утилс
    const startOfWeekForMonth = fnsUtils.startOfWeek(startOfMonth, { weekStartsOn: 1 });
    // TODO: перенести в утилс
    const startOffset = fnsUtils.differenceInCalendarDays(startOfMonth, startOfWeekForMonth);
    const endOffset = 6 - fnsUtils.getDaysInMonth(endOfMonth);

    return {
      daysInMonth, startOffset, endOffset
    }
}

export const dateToIso = (date: Date): string => {
  return date.toISOString();
}

export const combinedDateAndTime = (day, time) => {
  const hour = fnsUtils.getHours(time);
  const minute = fnsUtils.getMinutes(time);

  const dateWithHours = fnsUtils.setHours(day, hour);
  const dateWithMinutes = fnsUtils.setMinutes(dateWithHours, minute);
  
  return dateWithMinutes;
}

// Функция для парсинга строки даты
const parseDateString = (dateString: string): Date | null => {
  try {
    // Парсим строку в формате DD.MM.YYYY
    const date = fnsUtils.parse(dateString, 'dd.MM.yyyy', new Date());
    
    // Проверяем, что дата валидна
    if (isNaN(date.getTime())) {
      return null;
    }
    
    return date;
  } catch {
    return null;
  }
};

// Функция для парсинга строки даты с временем
const parseDateTimeString = (dateTimeString: string): Date | null => {
  // Список возможных форматов времени
  const timeFormats = [
    'dd.MM.yyyy, HH:mm',    // 20.05.2025, 01:30
    'dd.MM.yyyy, H:mm',     // 20.05.2025, 1:30
    'dd.MM.yyyy, HH:m',     // 20.05.2025, 01:3
    'dd.MM.yyyy, H:m',      // 20.05.2025, 1:3
  ];
  
  for (const format of timeFormats) {
    try {
      const date = fnsUtils.parse(dateTimeString, format, new Date());
      
      // Проверяем, что дата валидна
      if (!isNaN(date.getTime())) {
        return date;
      }
    } catch {
      continue;
    }
  }
  
  return null;
};

// Утилита для получения начальной даты из value (Date | string)
export const getInitialDateFromValue = (value?: Date | string): ParsedDateResult => {
  if (value) {
    // Если это строка, пытаемся распарсить
    if (typeof value === 'string' && value.trim() !== '') {
      // Сначала пытаемся распарсить с временем
      const parsedDateTime = parseDateTimeString(value);
      if (parsedDateTime) {
        return { date: parsedDateTime, hasTime: true };
      }
      
      // Если не получилось, пытаемся распарсить только дату
      const parsedDate = parseDateString(value);
      if (parsedDate) {
        return { date: parsedDate, hasTime: false };
      }
    }
    
    // Если это Date, возвращаем как есть (без времени)
    if (value instanceof Date) {
      return { date: value, hasTime: false };
    }
  }
  
  return { date: new Date(), hasTime: false };
};