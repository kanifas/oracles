'use client'

import { Dayjs } from "dayjs";
import { useState, FC, memo } from 'react';
import ScrollingTime from './ScrollingTime';

interface IProps {
  start: Dayjs
  end: Dayjs
  error?: string
  onChange: (start: Dayjs, end: Dayjs, error?: string) => void
}

const ScheduleTimeRange:FC<IProps> = ({
  start,
  end,
  error,
  onChange = () => {},
}) => {
  const [startDateState, setStartDateState] = useState(start);
  const [endDateState, setEndDateState] = useState(end);
  const [isOpenStartScrollTime, setIsOpenStartScrollTime] = useState(false);
  const [isOpenEndScrollTime, setIsOpenEndScrollTime] = useState(false);
  console.log(2);

  return (
    <>
      <div className="flex gap-4 w-full">
        <div className="w-1/2">
          <div className="mb-2 leading-none">Начало</div>
          <div
            className="bg-white rounded-3xl border border-solid border-brand-black px-4 pt-[10px] pb-[8px]"
            onClick={() => setIsOpenStartScrollTime(true)}
          >
            {startDateState.format('HH:mm')}
          </div>
        </div>

        <div className="w-1/2">
          <div className="mb-2 leading-none">Завершение</div>
          <div
            className="bg-white rounded-3xl border border-solid border-brand-black px-4 pt-[10px] pb-[8px]"
            onClick={() => setIsOpenEndScrollTime(true)}
          >
            {endDateState.format('HH:mm')}
          </div>
        </div>
      </div>

      {error && !isOpenStartScrollTime && !isOpenEndScrollTime && (
        <div className='text-red-500 pt-4 text-sm font-bold'>
          {error}
        </div>
      )}

      {isOpenStartScrollTime && (
        <ScrollingTime
          title="Начало"
          error={error}
          date={startDateState}
          onChange={date => {
            setStartDateState(date);
            onChange(date, endDateState);
          }}
          onClose={() => setIsOpenStartScrollTime(false)}
        />
      )}

      {isOpenEndScrollTime && (
        <ScrollingTime
          title="Завершение"
          error={error}
          date={endDateState}
          onChange={date => {
            setEndDateState(date);
            onChange(startDateState, date);
          }}
          onClose={() => setIsOpenEndScrollTime(false)}
        />
      )}
    </>
  )
}

export default memo(ScheduleTimeRange)
