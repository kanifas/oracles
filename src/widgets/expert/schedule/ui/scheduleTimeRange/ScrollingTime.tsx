'use client'

import dayjs, { Dayjs } from 'dayjs';
import {
  FC,
  memo,
  useEffect,
  useRef,
  useState,
  WheelEvent,
  TouchEvent,
} from 'react'
import { Icon } from '@/shared/ui';

interface IProps {
  date?: Dayjs
  onChange: (d: Dayjs) => void
  onClose: () => void
  title?: string
  error?: string
}

const ScrollingTime: FC<IProps> = ({
  date = dayjs(),
  onChange,
  onClose,
  title,
  error,
}) => {
  const hoursColumn = [];
  const minutesColumn = [];

  for (let i = 0; i < 24; i++) {
    hoursColumn.push(i < 10 ? '0' + i : i)
  }

  for (let i = 0; i < 60; i++) {
    minutesColumn.push(i < 10 ? '0' + i : i)
  }

  const modalRef = useRef<HTMLDivElement>(null);
  const hoursColumnRef = useRef<HTMLDivElement>(null);
  const minutesColumnRef = useRef<HTMLDivElement>(null);
  const [hour, setHour] = useState(0);
  const [minute, setMinute] = useState(0);
  const onChangeTimer = useRef<ReturnType<typeof setTimeout>>(setTimeout(() => {}))
  const touchStartY = useRef<number>(0);
  const touchMoveY = useRef<number>(0);
  const threshold = useRef(25);
  const touchStartTime = useRef(0);
  const oldHoursColumnOffset = useRef(0);
  const oldMinutesColumnOffset = useRef(0);

  useEffect(() => {
    setHour(date.hour());
    setMinute(date.minute());
  }, [date]);

  useEffect(() => {
    if (modalRef.current && hoursColumnRef.current && minutesColumnRef.current) {
      const hourElement = hoursColumnRef.current.querySelectorAll('div')[hour];
      const minuteElement = minutesColumnRef.current.querySelectorAll('div')[minute];

      const modalTop = modalRef.current.getBoundingClientRect().top;
      const modalHeight = modalRef.current.getBoundingClientRect().height;

      const modalHorizon = modalTop + modalHeight / 2;
      if (hourElement) {
        const hourHorison = modalTop + hourElement.offsetTop + hourElement.offsetHeight / 2;
        const diff = modalHorizon - hourHorison;
        hoursColumnRef.current.style.cssText = `transition: transform 0.5s; transform: translateY(${diff}px)`;
        //transition: transform 0.5s ease-out;
      }
      if (minuteElement) {
        const minuteHorison = modalTop + minuteElement.offsetTop + minuteElement.offsetHeight / 2;
        const diff = modalHorizon - minuteHorison;
        minutesColumnRef.current.style.cssText = `transition: transform 0.5s; transform: translateY(${diff}px)`;
      }
    }

    clearTimeout(onChangeTimer.current);
    onChangeTimer.current = setTimeout(() => {
      if (date.hour() == hour && date.minute() == minute) {
        return
      }
      onChange(date.hour(hour).minute(minute));
    }, 500);
  }, [hour, minute, date, onChange]);

  console.log(3);

  const onHoursTouchStart = (event: TouchEvent) => {
    if (!hoursColumnRef.current || !modalRef.current) {
      return
    }

    touchStartTime.current = performance.now();

    touchStartY.current = event.touches[0].clientY;

    const matrix = getComputedStyle(hoursColumnRef.current).transform.match(/matrix(3d)?\(([^)]+)\)/);
    if (matrix) {
      const values = matrix[2].split(', ').map(parseFloat);
      oldHoursColumnOffset.current = values[5];
    }
  };

  const onHoursTouchMove = (event: TouchEvent) => {
    if (!hoursColumnRef.current) return;

    touchMoveY.current = event.touches[0].clientY;
    const deltaY = event.touches[0].clientY - touchStartY.current;
    threshold.current = deltaY;

    if (deltaY < 0) {
      // console.log('Вверх');
      if (hour === 23) {
        return
      }
    }
    if (deltaY > 0) {
      if (hour === 0) {
        return
      }
      // console.log('Вниз')
    }

    const newOffset = oldHoursColumnOffset.current + deltaY;
    hoursColumnRef.current.style.cssText = `
      transition: transform 0s; transform: translateY(${newOffset}px)
    `;
  };

  const onHoursTouchEnd = (event: TouchEvent) => {
    if (!hoursColumnRef.current) return;

    const absThreshold = Math.abs(threshold.current);
    if (absThreshold < 26) {
      hoursColumnRef.current.style.cssText = `transition: transform 0.5s; transform: translateY(${oldHoursColumnOffset.current}px)`;
      return;
    }

    const endY = event.changedTouches[0].clientY;
    const distance = endY - touchStartY.current;

    const endTime = performance.now();
    const time = endTime - touchStartTime.current; // Время в миллисекундах

    const speed = Math.abs(distance) / time; // Скорость в px/ms

    const way = speed * 500;

    // console.log({distance, speed, way});
    const hours = Math.floor(way / 50);
    if (distance < 0) {
      let newHour = hour + hours;
      if (newHour > 23) {
        newHour = 23;
      }
      setHour(newHour);
    } else {
      let newHour = hour - hours;
      if (newHour < 0) {
        newHour = 0;
      }
      setHour(newHour);
    }
  };

  const onMinutesTouchStart = (event: TouchEvent) => {
    if (!minutesColumnRef.current || !modalRef.current) {
      return
    }

    touchStartTime.current = performance.now();

    touchStartY.current = event.touches[0].clientY;

    const matrix = getComputedStyle(minutesColumnRef.current).transform.match(/matrix(3d)?\(([^)]+)\)/);
    if (matrix) {
      const values = matrix[2].split(', ').map(parseFloat);
      oldMinutesColumnOffset.current = values[5];
    }
  };

  const onMinutesTouchMove = (event: TouchEvent) => {
    if (!minutesColumnRef.current) return;

    touchMoveY.current = event.touches[0].clientY;
    const deltaY = event.touches[0].clientY - touchStartY.current;
    threshold.current = deltaY;

    if (deltaY < 0) {
      // console.log('Вверх');
      if (minute === 59) {
        return
      }
    }
    if (deltaY > 0) {
      // console.log('Вниз');
      if (minute === 0) {
        return
      }
    }

    const newOffset = oldMinutesColumnOffset.current + deltaY;
    minutesColumnRef.current.style.cssText = `
      transition: transform 0s; transform: translateY(${newOffset}px)
    `;
  };

  const onMinutesTouchEnd = (event: TouchEvent) => {
    if (!minutesColumnRef.current) return;

    const absThreshold = Math.abs(threshold.current);
    if (absThreshold < 26) {
      minutesColumnRef.current.style.cssText = `transition: transform 0.5s; transform: translateY(${oldMinutesColumnOffset.current}px)`;
      return;
    }

    const endY = event.changedTouches[0].clientY;
    const distance = endY - touchStartY.current;

    const endTime = performance.now();
    const time = endTime - touchStartTime.current; // Время в миллисекундах

    const speed = Math.abs(distance) / time; // Скорость в px/ms

    const way = speed * 500;

    // console.log({distance, speed, way});
    const minutes = Math.floor(way / 50);
    if (distance < 0) {
      let newMinute = minute + minutes;
      if (newMinute > 59) {
        newMinute = 59;
      }
      setMinute(newMinute);
    } else {

      let newMinute = minute - minutes;
      if (newMinute < 0) {
        newMinute = 0;
      }
      setMinute(newMinute);
    }
  };

  const onHoursScroll = (event: WheelEvent) => {
    if (event.deltaY < 0) {
      const newHour = hour - 1 < 0 ? 0 : hour - 1;
      setHour(newHour);
    } else if (event.deltaY > 0) {
      const newHour = hour + 1 > 23 ? 23 : hour + 1;
      setHour(newHour);
    }
  };

  const onMinutesScroll = (event: WheelEvent) => {
    if (event.deltaY < 0) {
      const newMinute = minute - 1 < 0 ? 0 : minute - 1;
      setMinute(newMinute);
    } else if (event.deltaY > 0) {
      const newMinute = minute + 1 > 59 ? 59 : minute + 1;
      setMinute(newMinute);
    }
  };


  return (
    <div ref={modalRef} className='scrolling-time absolute left-0 top-0 right-0 bottom-0 bg-brand-white'>
      <div
        className='absolute top-0 left-0 right-1/2 bottom-0 text-4xl overflow-hidden cursor-default text-right pr-3 font-mono'
        onTouchStart={onHoursTouchStart}
        onTouchMove={onHoursTouchMove}
        onTouchEnd={onHoursTouchEnd}
        onWheel={onHoursScroll}
      >
        <div ref={hoursColumnRef}>
          {hoursColumn.map(hh => (
            <div
              key={hh}
              className="h-[50px] flex items-center justify-end"
            >
              {hh}
            </div>
          ))}
        </div>
      </div>
      <div
        className='absolute top-0 left-1/2 right-0 bottom-0 text-4xl overflow-hidden cursor-default pl-3 font-mono'
        onTouchStart={onMinutesTouchStart}
        onTouchMove={onMinutesTouchMove}
        onTouchEnd={onMinutesTouchEnd}
        onWheel={onMinutesScroll}
      >
        <div ref={minutesColumnRef}>
          {minutesColumn.map(mm => (
            <div
              key={mm}
              className="h-[50px] flex items-center justify-start"
            >
              {mm}
            </div>
          ))}
        </div>
      </div>

      <div className='absolute left-0 top-0 right-0 bottom-0 pointer-events-none flex justify-center items-center text-3xl leading-none '>:</div>

      <div
        className="absolute right-4 top-4 z-50 cursor-pointer"
        onClick={() => {
          onClose();
        }}
      >
        <Icon type="cross" color='black' />
      </div>

      {title && (
        <div className='absolute left-4 top-3 z-50'>
          {title}
        </div>
      )}

      {error && (
        <div className='absolute bottom-4 w-full left-0 text-red-500 text-sm font-bold text-center z-[100]'>
          {error}
        </div>
      )}
    </div>
  )
}

export default memo(ScrollingTime)