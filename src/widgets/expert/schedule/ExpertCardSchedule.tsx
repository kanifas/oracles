'use client'

import { Dayjs } from 'dayjs';
import { FC, useState, useRef, HTMLAttributes } from 'react';
import { Button, Icon } from '@/shared/ui';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { IScheduleRecord } from '@/shared/types';

import dayjs from 'dayjs';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isBetween from 'dayjs/plugin/isBetween';
import duration, { Duration } from "dayjs/plugin/duration";
import 'dayjs/locale/ru';
import scheduleSlider from './utils/scheduleSlider';
import BookingModal from './BookingModal';
import { BookingTimeRange } from './ui';

dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);
dayjs.extend(isBetween);
dayjs.extend(duration);

interface IProps extends HTMLAttributes<HTMLElement> {
  data: IScheduleRecord[]
  expertId: string
}

// Сортировка записей в столбце
const sortRecordsByStart = (records: IScheduleRecord[]) => {
  return records.toSorted((recordA, recordB) => {
    if (dayjs(recordA.start).isBefore(recordB.start)) {
      return -1
    }
    return 1
  })
}

interface IBookContext {
  rangeId?: number
  min?: Dayjs
  max?: Dayjs
  start?: Dayjs
  duration?: Duration
  error?: string
}

const ExpertCardSchedule: FC<IProps> = ({
  data = [],
  expertId = '',
  ...otherProps
}) => {
  const prevRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trainRef = useRef<HTMLDivElement>(null);
  const [bookContext, setBookContext] = useState<IBookContext>();

  // Берёт всю кучу записей
  // Собирает в колонки по дням
  const [hash, setHash] = useState<Record<string, IScheduleRecord[]>>(() => {
    const initedHash = data.reduce((
      acc: Record<string, IScheduleRecord[]>,
      item: IScheduleRecord
    ) => {
      // Ключ это день format('YYYY-MM-DD')
      const key = dayjs(item.start).format('YYYY-MM-DD');
      if (!acc[key]) {
        acc[key] = []
      }
      acc[key].push(item);
      return acc
    }, {});

    // Сортировка по возрастанию
    Object.keys(initedHash).forEach(key => {
      initedHash[key] = sortRecordsByStart(initedHash[key])
    })

    return initedHash
  });

  const handleBook = async () => {
    // if (!bookContext?.rangeId) {
    //   return
    // }
    // const cloneHash = {...hash}
    // for (const key of Object.keys(cloneHash)) {
    //   for (const { id } of cloneHash[key]) {
    //     if (id === recordId) {
    //       cloneHash[key] = cloneHash[key].filter(rec => rec.id !== id)
    //       if (cloneHash[key].length === 0) {
    //         delete cloneHash[key]
    //       }
    //       setHash(cloneHash)
    //       return
    //     }
    //   }
    // }
  }

  setTimeout(() => {
    scheduleSlider.init({
      prevButton: prevRef.current,
      nextButton: nextRef.current,
      wrapper: wrapperRef.current,
      train: trainRef.current,
    })
  }, 100);

  return (
    <div {...otherProps}>
      <LocalizationProvider
        dateAdapter={AdapterDayjs}
        adapterLocale="ru"
      >
        <div>
          <h2 className="text-xl leading-none font-serif mb-4 flex justify-between">
            Расписание эксперта {expertId}
            {Object.keys(hash).length > 3 && (
              <div className="flex gap-3">
                <div ref={prevRef} className='cursor-pointer'>
                  <Icon type='left' color='black' />
                </div>
                <div ref={nextRef} className='cursor-pointer'>
                  <Icon type='right' color='black' />
                </div>
              </div>
            )}
          </h2>
          <div ref={wrapperRef} className="overflow-hidden w-full">
            <div ref={trainRef} className="flex flex-nowrap gap-4">
              {Object.keys(hash)
              .toSorted((a, b) => {
                if (dayjs(a).isBefore(b)) return -1;
                return 1
              }).map(key=> (
                <div key={key} className="flex flex-col gap-4">
                  <div className="text-black font-semibold">
                    {dayjs(key).locale('ru').format('DD MMM dd')}
                  </div>
                  {hash[key].map(({ id, start, end }) => (
                    <Button
                      key={id}
                      compact
                      className="text-sm leading-none"
                      style={{
                        color: bookContext && bookContext.rangeId === id ? '#fff' : '#1E1D2B',
                        background: bookContext && bookContext.rangeId === id ? '#6D974C' : '#F0E7E1'
                      }}
                      onClick={() => {
                        setBookContext({
                          rangeId: id,
                          min: dayjs(start),
                          max:dayjs(end),
                          start: dayjs(start),
                          duration: dayjs.duration(10, 'm')
                        });
                      }}
                    >
                      {dayjs(start).format('HH:mm')}
                      {'-'}
                      {dayjs(end).format('HH:mm')}
                    </Button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {bookContext && bookContext.start && (
          <div className='mt-10'>
            <h2 className="text-xl leading-none font-serif mb-4 flex justify-between">
              Детали сеанса
            </h2>
            <div className='bg-[#F0E7E1] rounded-[10px] p-4'>
              <BookingTimeRange
                start={bookContext.start}
                duration={bookContext.duration || dayjs.duration(10, 'm')}
                error={bookContext.error}
                onChange={(start, duration) => {
                  if (start.isBefore(bookContext.min)) {
                    setBookContext(context => ({
                      ...context,
                      start,
                      duration,
                      error: 'Время начала раньше допустимого',
                    }));
                    return
                  }

                  if (duration.minutes() < 10) {
                    setBookContext(context => ({
                      ...context,
                      start,
                      duration,
                      error: 'Минимальное время сеанса 10 минут',
                    }));
                    return
                  }

                  if (start.add(duration).isAfter(bookContext.max)) {
                    setBookContext(context => ({
                      ...context,
                      start,
                      duration,
                      error: 'Слишком долгая длительность',
                    }));
                    return
                  }

                  setBookContext(context => ({
                    ...context,
                    start,
                    duration,
                    error: undefined,
                  }));
                }}
              />
              {bookContext && bookContext.error && (
                <div className='text-red-500 my-4 text-sm font-bold'>
                  {bookContext.error}
                </div>
              )}
              <div className='text-[#858493] text-sm my-5'>
                Выберите длительность консультации - от 10 минут и более. Нажимая “Забронировать”,
                вы вносите депозит на счет в личном кабинете для бронирования сеанса.
                В случае отмены или досрочного завершения сеанса, средства вернутся в ваш личный кабинет.
              </div>
              <Button onClick={handleBook} disabled={Boolean(bookContext.error)}>
                Забронировать
              </Button>
            </div>
          </div>
        )}

        {/* <BookingModal
          open={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          timeSlot={selectedTimeSlot}
          expertId={expertId}
          recordId={editingRecord?.id || ''}
          price={2400.00}
        /> */}
      </LocalizationProvider>
    </div>
  )
}

export default ExpertCardSchedule
