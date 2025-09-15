import React, { ChangeEvent } from "react";
import { useCalendar } from "./hooks/useCalendar";
import {
  DateInput,
  Backdrop,
  Container,
  Wrapper,
  Top,
  Bottom,
  Mode,
  WeekDayLabel,
  Month,
  Time,
} from './components';
import { formatDateForDisplay, getInitialDateFromValue } from "./utils/date";
import type { CalendarProps } from "./types/calendar";
import "./styles.scss"

const Calendar = (props: CalendarProps) => {
  const {
    onChange,
    withTime = false,
    value,
    placeholder,
  } = props;

  const parsedValue = getInitialDateFromValue(value);
  const {state, actions} = useCalendar(parsedValue.date, withTime, onChange, parsedValue.hasTime);
  
  console.log(state);
  return (
    <>
      <Backdrop
        onClick={() => {
          console.log('backdrop');
        }}
      >
        <DateInput
          placeholder={placeholder}
          value={state.selectedDate ? formatDateForDisplay(state.selectedDate, withTime, state.hasUserChosenTime) : ''}
          onChange={onChange}
        />
        <Container className="ipwndate container">
          <>
            <Wrapper type="base">
              <Top
                innerDate={state.innerDate}
                navigateToDate={actions.navigateToDate}
                setViewMode={actions.setViewMode}
                viewMode={state.viewMode}
              />
              <Mode
                innerDate={state.innerDate}
                viewMode={state.viewMode}
                setViewMode={actions.setViewMode}
                setInnerDate={actions.setInnerDate}
                selectedDate={state.selectedDate}
                innerYear={state.innerYear}
                setInnerYear={actions.setInnerYear}
              >
                <WeekDayLabel
                  
                />
                <Month 
                  innerDate={state.innerDate}
                  selectDay={actions.selectDay}
                  setActiveIndex={actions.setActiveIndex}
                  withTime={withTime}
                  hasUserChosenTime={state.hasUserChosenTime}
                  userChosenTime={state.userChosenTime}
                  setHasUserChosenTime={actions.setHasUserChosenTime}
                  setUserChosenTime={actions.setUserChosenTime}
                  selectedDate={state.selectedDate}
                />
              </Mode>
            </Wrapper>
            {
              withTime && (
                <Wrapper type="mods">
                <Time 
                  defaultPeriod={state.defaultPeriod}
                  innerDate={state.innerDate}
                  selectTime={actions.selectTime}
                  selectedDate={state.selectedDate}
                  setHasUserChosenTime={actions.setHasUserChosenTime}
                  setUserChosenTime={actions.setUserChosenTime}
                  hasUserChosenTime={state.hasUserChosenTime}
                  userChosenTime={state.userChosenTime}
                />
                </Wrapper>
              )
            }
          </>
          <Bottom 
            resetToToday={actions.resetToToday}
          />
        </Container>
      </Backdrop>
    </>
  )
}

export default Calendar;