'use client'

import clsx from 'clsx';
import dayjs, { Dayjs } from "dayjs";
import { useMask, format, unformat } from '@react-input/mask';
import { useRef, useState, KeyboardEvent, useCallback, FC, ChangeEvent } from 'react';
import { Input } from '@/shared/ui';
import { setRole } from '@/shared/utils';
import ScrollingTime from './ScrollingTime'

interface IProps {
  min?: Dayjs
  max?: Dayjs
  start: Dayjs
  end: Dayjs
  onChange: (start: Dayjs, end: Dayjs, error?: string) => void
}

const options = {
  mask: '__:__',
  replacement: {_: /\d/},
};

const ScheduleTimeRange:FC<IProps> = ({
  min,
  max,
  start,
  end,
  onChange = () => {},
}) => {
  const inputStartRef = useMask(options);
  const inputEndRef = useMask(options);
  const [startValue, setStartValue] = useState(start.format('HH:mm'));
  const [endValue, setEndValue] = useState(end.format('HH:mm'));
  const [openScrollTime, setOpenScrollTime] = useState(false);


  const handleStartInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    // const value = unformat(
    //   event.target.value,
    //   { mask: '__:__', replacement: {_: /\d/} }
    // )
    // let value = event.target.value;
    // console.log(value);

    // setStartValue(event.target.value);
    //onChange(value)
  }

  const handleEndInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    // const value = unformat(
    //   event.target.value,
    //   { mask: '__:__', replacement: {_: /\d/} }
    // )
    // console.log(event.target.value);
    // setEndValue(event.target.value);
    //onChange(value)
  }

  return (
    <>
      <div className="flex gap-4">
        <div>
          <div className="mb-2 leading-none">Начало</div>
          <div className="bg-white rounded-3xl border border-solid border-brand-black px-4 pt-[10px] pb-[8px] flex items-center justify-center"
            onClick={() => setOpenScrollTime(true)}
          >
            <input
              className="border-none outline-none p-0 w-full text-base leading-[18px] font-serif"
              placeholder=''
              ref={inputStartRef}
              value={startValue}
              onChange={handleStartInputChange}
              type="tel"
              // onKeyDown={onKeyDown}
            />
          </div>
        </div>

        <div>
          <div className="mb-2 leading-none">Завершение</div>
          <div className="bg-white rounded-3xl border border-solid border-brand-black px-4 pt-[10px] pb-[8px] flex items-center justify-center">
            <input
              className="border-none outline-none p-0 w-full text-base leading-[18px] font-serif"
              placeholder=''
              ref={inputEndRef}
              value={endValue}
              onChange={handleEndInputChange}
              type="tel"
              // onKeyDown={onKeyDown}
            />
          </div>
        </div>
      </div>

      {openScrollTime && (
        <ScrollingTime
          date={start}
          onChange={(date) => {
            setStartValue(date.format('HH:mm'));
            console.log(date.format('HH:mm'));
          }}
          onClose={() => setOpenScrollTime(false)}
        />
      )}
    </>
  )
}

export default ScheduleTimeRange
