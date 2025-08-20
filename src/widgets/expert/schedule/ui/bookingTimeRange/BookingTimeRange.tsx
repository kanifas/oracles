'use client'

import dayjs, { Dayjs } from "dayjs";
import duration, { Duration } from "dayjs/plugin/duration";
import { useState, FC, memo } from 'react';
import ScrollingTime from '../scheduleTimeRange/ScrollingTime';
import { Modal, Icon } from "@/shared/ui";


dayjs.extend(duration);

interface IProps {
  start: Dayjs
  duration: Duration
  onChange: (start: Dayjs, duration: Duration) => void
  error?: string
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
              {startDateState.format('HH:mm')}
            </div>
          </div>

          <div className="w-1/2 mb-2">
            <div className="mb-2 leading-none">Длительность</div>
            <div
              className="bg-white rounded-3xl border border-solid border-brand-black px-4 pt-[10px] pb-[8px] relative"
              onClick={() => setIsOpenDurationScrollTime(true)}
            >
              {durationState.format('HH:mm')}

              {!error && (
                <Icon
                  className="absolute right-[6px] top-[6px]"
                  type="ok"
                  round
                  background="#6D974C"
                  size={30}
                />
              )}
            </div>
          </div>
        </div>
        {!error && (<div className="text-[#6D974C] text-sm leading-4">Прекрасный выбор! Это время доступно.</div>)}
        {error && (<div className="text-[#C36739] text-sm leading-4">{error}</div>)}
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
              date={startDateState}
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
              date={dayjs().hour(durationState.hours()).minute(durationState.minutes())}
              onChange={date => {
                const durationFromDate = dayjs.duration({
                  hours: date.hour(),
                  minutes: date.minute()
                });
                setDurationState(durationFromDate);
                onChange(startDateState, durationFromDate);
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
