export const TIME_INTERVAL_MINUTES = 30;
export const DATE_FORMAT = 'P';
export const DATETIME_FORMAT = 'Pp';

export const CSS_CLASSES = {
  DAY_ITEM: 'day item',
  ACTIVE: 'active',
  TODAY: 'today',
  EMPTY: 'empty',
} as const;

export const CALENDAR_DEFAULTS = {
  LOCALE: 'ru',
  WEEK_STARTS_ON: 1,
  SHOW_TODAY_BUTTON: true,
  SHOW_TIME_PICKER: false,
  TIME_INTERVAL: 30,
} as const;
