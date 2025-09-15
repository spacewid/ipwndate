export type ViewMode = 'days' | 'months' | 'years';
export type Nullable<T> = T | null;

export interface CalendarState {
  viewMode: ViewMode;
  isOpen: boolean;
  activeDay?: number;
  innerDate: Nullable<Date>;
  hasUserChosenTime: boolean;
  userChosenTime?: Date;
  selectedDate: Nullable<Date>; // Отдельное состояние для DateInput
  defaultPeriod: boolean; // Находимся ли в дефолтном периоде (текущий месяц/год)
  innerYear: Nullable<number>;
}

export interface CalendarActions {
  setViewMode: (mode: ViewMode) => void;
  setActiveIndex: (dayIndex: number) => void;
  
  // Новые действия - с разной логикой обновления DateInput
  selectDay: (date: Date) => void; // Обновляет DateInput
  selectTime: (date: Date) => void; // НЕ обновляет DateInput
  navigateToDate: (date: Date) => void; // НЕ обновляет DateInput
  resetToToday: () => void; // НЕ обновляет DateInput
  
  // Старые действия (для обратной совместимости)
  setInnerDate: (date: Date) => void;
  setInnerDateWithTime: (date: Date) => void;
  setHasUserChosenTime: (flag: boolean) => void;
  setUserChosenTime: (time: Date) => void;
  setInnerYear: (year: number) => void;
}

export interface CalendarProps {
  value?: Date | string;
  onChange?: (date: string) => void;
  withTime?: boolean;
  locale?: string;
  className?: string;
  placeholder?: string;
}