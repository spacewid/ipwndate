import {
  getDaysInMonth,
  format,
  startOfWeek,
  addDays,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  differenceInCalendarDays,
  getDate,
  getDay,
  getMonth,
  getYear,
  addMonths,
  eachYearOfInterval,
  addYears,
  subMonths,
  eachMonthOfInterval,
  startOfYear,
  startOfDay,
  setMonth,
  setYear,
  Locale,
  DateArg,
  Interval,
  startOfToday,
  addMinutes,
  isSameDay,
  isToday,
  isSameMonth,
  isSameYear,
  setHours,
  setMinutes,
  getHours,
  getMinutes,
  parse,
  isWeekend,
} from 'date-fns';

import { ru } from 'date-fns/locale';

type BaseOptions = {
  weekStartsOn?: number;
};

type FormatOptions = {
  locale?: Locale;
};

type StartOfWeekOptions = BaseOptions & {
  locale?: Locale;
};

type StartOfMonthOptions = BaseOptions;
type EndOfMonthOptions = BaseOptions;

type Options = BaseOptions | FormatOptions | StartOfWeekOptions | StartOfMonthOptions | EndOfMonthOptions;

/**
 * Умная обертка для методов date-fns
 * @template T
 * @param {Function} fn - оригинальная функция из date-fns
 * @param {Object} defaultOptions - дефолтные опции
 * @returns {Function} - обернутая функция
 */
const withLocale = <T extends (date: DateArg<Date>, ...args: unknown[]) => unknown>(
  fn: T,
  defaultOptions: Options = { locale: ru }
): T => {
  return ((date: DateArg<Date>, ...args: unknown[]) => {
    const lastArg = args[args.length - 1];
    const hasOptions = lastArg && typeof lastArg === 'object' && !(lastArg instanceof Date);
    
    if (hasOptions) {
      const options = { ...defaultOptions, ...lastArg };
      return fn(date, ...args.slice(0, -1), options);
    }
    
    return fn(date, ...args, defaultOptions);
  }) as T;
};

/**
 * Умная обертка для методов date-fns, работающих с интервалами
 * @template T
 * @param {Function} fn - оригинальная функция из date-fns
 * @param {Object} defaultOptions - дефолтные опции
 * @returns {Function} - обернутая функция
 */
const withLocaleInterval = <T extends (interval: Interval<DateArg<Date>, DateArg<Date>>, ...args: unknown[]) => unknown>(
  fn: T,
  defaultOptions: Options = { locale: ru }
): T => {
  return ((interval: Interval<DateArg<Date>, DateArg<Date>>, ...args: unknown[]) => {
    const lastArg = args[args.length - 1];
    const hasOptions = lastArg && typeof lastArg === 'object' && !(lastArg instanceof Date);
    
    if (hasOptions) {
      const options = { ...defaultOptions, ...lastArg };
      return fn(interval, ...args.slice(0, -1), options);
    }
    
    return fn(interval, ...args, defaultOptions);
  }) as T;
};

const fnsUtils = {
  getDaysInMonth: withLocale(getDaysInMonth),
  format: withLocale(format),
  startOfWeek: withLocale(startOfWeek),
  startOfMonth: withLocale(startOfMonth),
  endOfMonth: withLocale(endOfMonth),
  addDays: withLocale(addDays),
  eachDayOfInterval: withLocaleInterval(eachDayOfInterval),
  differenceInCalendarDays: withLocale(differenceInCalendarDays),
  getDate: withLocale(getDate),
  getDay: withLocale(getDay),
  getMonth: withLocale(getMonth),
  getYear: withLocale(getYear),
  addMonths: withLocale(addMonths),
  eachYearOfInterval: withLocaleInterval(eachYearOfInterval),
  addYears: withLocale(addYears),
  subMonths: withLocale(subMonths),
  eachMonthOfInterval: withLocaleInterval(eachMonthOfInterval),
  startOfYear: withLocale(startOfYear),
  setMonth: withLocale(setMonth),
  setYear: withLocale(setYear),
  startOfToday,
  startOfDay: withLocale(startOfDay),
  addMinutes,
  isSameDay,
  isToday,
  isSameMonth,
  isSameYear,
  setHours,
  setMinutes,
  getHours,
  getMinutes,
  parse,
  isWeekend,
};

export default fnsUtils;
