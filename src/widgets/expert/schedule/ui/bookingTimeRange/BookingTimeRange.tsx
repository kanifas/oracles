'use client'

import dayjs, { Dayjs } from "dayjs";
import duration, { Duration } from "dayjs/plugin/duration";
import { useState, FC, memo } from 'react';
import ScrollingTime from '../scheduleTimeRange/ScrollingTime';
import { Modal } from "@/shared/ui";

dayjs.extend(duration);

interface IProps {
  start: Dayjs
  duration: Duration
  error?: string
  onChange: (start: Dayjs, duration: Duration) => void
}

const BookingTimeRange:FC<IProps> = ({
  start,
  duration,
  error,
  onChange = () => {},
}) => {
  const [startDateState, setStartDateState] = useState(start);
  const [durationState, setDurationState] = useState(duration);
  const [isOpenStartScrollTime, setIsOpenStartScrollTime] = useState(false);
  const [isOpenDurationScrollTime, setIsOpenDurationScrollTime] = useState(false);
  // console.log(
  //   dayjs().hour(duration.hours()).minute(duration.minutes()).format('HH:mm')
  // )
  return (
    <>
      <div>
        <div className="flex gap-4 w-full">
          <div className="w-1/2">
            <div className="mb-2 leading-none">Начало сеанса</div>
            <div
              className="bg-white rounded-3xl border border-solid border-brand-black px-4 pt-[10px] pb-[8px]"
              onClick={() => setIsOpenStartScrollTime(true)}
            >
              {start.format('HH:mm')}
            </div>
          </div>

          <div className="w-1/2">
            <div className="mb-2 leading-none">Длительность</div>
            <div
              className="bg-white rounded-3xl border border-solid border-brand-black px-4 pt-[10px] pb-[8px]"
              onClick={() => setIsOpenDurationScrollTime(true)}
            >
              {duration.format('HH:mm')}
            </div>
          </div>
        </div>
      </div>

      {isOpenStartScrollTime && (
        <Modal
          open={isOpenStartScrollTime}
          onClose={() => setIsOpenStartScrollTime(false)}
        >
          <div className="min-h-52">
            <ScrollingTime
              title="Начало"
              error={error}
              date={start}
              onChange={date => {
                setStartDateState(date);
                onChange(date, durationState);
              }}
              onClose={() => setIsOpenStartScrollTime(false)}
            />
          </div>
        </Modal>
      )}

      {isOpenDurationScrollTime && (
        <Modal
          open={isOpenDurationScrollTime}
          onClose={() => setIsOpenDurationScrollTime(false)}
        >
          <div className="min-h-52">
            <ScrollingTime
              title="Длительность"
              error={error}
              date={dayjs().hour(duration.hours()).minute(duration.minutes())}
              onChange={date => {
                // const durationFromDate = duration.hours()
                // setDurationState(duration);
                // onChange(startDateState, date);

                // onChange(start, duration);
              }}
              onClose={() => setIsOpenDurationScrollTime(false)}
            />
          </div>
        </Modal>
      )}
    </>
  )
}

export default memo(BookingTimeRange)
