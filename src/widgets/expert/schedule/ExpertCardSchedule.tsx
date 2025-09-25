'use client'

import toast, { Toaster } from 'react-hot-toast';
import { Dayjs } from 'dayjs';
import { useRouter, useSearchParams } from 'next/navigation'
import { FC, useState, useRef, HTMLAttributes, useEffect } from 'react';
import { Button, Icon } from '@/shared/ui';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { IScheduleRecord, IExpertBook } from '@/shared/types';

import dayjs from 'dayjs';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isBetween from 'dayjs/plugin/isBetween';
import duration, { Duration } from "dayjs/plugin/duration";
import 'dayjs/locale/ru';
dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);
dayjs.extend(isBetween);
dayjs.extend(duration);

import { createPromiseManipulator, hasRole, isClient, isExpert } from '@/shared/utils';
import scheduleSlider from './utils/scheduleSlider';
// import BookingModal from './BookingModal';
import { ClientService, userHistory } from '@/shared/services';
import { BookingTimeRange } from './ui';
import Link from 'next/link';

interface IProps extends HTMLAttributes<HTMLElement> {
  data: IScheduleRecord[]
  rate: number,
  expertId: number,
  refetch?: () => void,
  clientBalance?: number,
}

type THashRecord = {
  id: number
  start: string
  end: string
  status?: "SUSPENDED" | "BOOKED" | "REJECTED" | "COMPLETED"
  isBook?: boolean
  books?: IExpertBook[]
  client?: IExpertBook['client']
};

type THash = Record<string, THashRecord[]>

// Сортировка записей в столбце
const sortRecords = (records: THashRecord[]) => {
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
  rate,
  expertId,
  refetch = () => {},
  clientBalance,
  ...otherProps
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prevRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trainRef = useRef<HTMLDivElement>(null);
  const [bookContext, setBookContext] = useState<IBookContext>({});
  const [remountTimeRangeKey, setRemountTimeRangeKey] = useState(Math.random());

  const hash:THash = data
  .filter(item => {
    const currentDate = dayjs();
    return dayjs(item.start).get('year') >= currentDate.get('year')
    && dayjs(item.start).get('month') >= currentDate.get('month')
    && dayjs(item.start).get('date') >= currentDate.get('date')
  })
  .reduce((
    acc: THash,
    item: THashRecord
  ) => {
    const key = dayjs(item.start).format('YYYY-MM-DD');
    if (!acc[key]) {
      acc[key] = [];
    }
    // Если есть брони, делаем разбиение диапазона
    if (item.books && item.books.length > 0) {
      const rangeId = item.id;
      const freePlaces = [];

      for (const book of item.books) {
        if (freePlaces.length === 0) {
          const left: THashRecord = {
            id: rangeId,
            start: item.start,
            end: book.start,
          };
          const right: THashRecord = {
            id: rangeId,
            start: book.end,
            end: item.end,
          };
          freePlaces.push(left, right);
        } else {
          const intersectedRangeIndex = freePlaces.findIndex(place => (
            dayjs(book.start).isSameOrAfter(place.start) && dayjs(book.end).isSameOrBefore(place.end)
          ));
          if (intersectedRangeIndex >= 0) {
            const intersectedRange = freePlaces[intersectedRangeIndex];
            freePlaces.splice(intersectedRangeIndex, 1);
            const left: THashRecord = {
              id: rangeId,
              start: intersectedRange.start,
              end: book.start,
            };
            const right: THashRecord = {
              id: rangeId,
              start: book.end,
              end: intersectedRange.end,
            };
            freePlaces.push(left, right);
          }
        }
      }
      acc[key].push(
        ...freePlaces,
        /*
          Для юзера в карте эксперта брони не показываем
          ...item.books.map(book => ({...book, isBook: true}))
        */
      );
    } else {
      acc[key].push(item);
    }
    return acc;
  }, {});

  // Сортировка по возрастанию в колонках
  Object.keys(hash).forEach(key => {
    hash[key] = sortRecords(hash[key]);
  });

  useEffect(() => {
    if (searchParams.has('restore')) {
      if (isExpert()) {
        // Если незалогиненным оказался Эксперт, то чистим стор
        userHistory.clearBook();
      }
      if (isClient()) {
        // Пробуем достать из стора
        const state = userHistory.getState();
        // Сразу чистим
        userHistory.clearBook();
        // Если есть сохранённое, то восстанавливаем
        if (state) {
          setBookContext(context => ({
            ...context,
            rangeId: state.rangeId,
            start: dayjs(state.start),
            duration: dayjs.duration(state.duration, 'm'),
          }))
        }
      }
      // И в любом случае убираем параметр из урла, больше не нужен
      const url = new URL(window.location.href);
      const params = url.searchParams;
      params.delete('restore');
      history.replaceState(null, '', url.toString());
    }
  }, [searchParams]);

  const handleBook = async () => {
    if (!bookContext?.rangeId || !bookContext.start || !bookContext.duration) {
      return
    }
    if (!hasRole()) {
      userHistory.save({
        book: {
          rangeId: bookContext.rangeId,
          // min?: Dayjs
          // max?: Dayjs
          start: bookContext.start.format('YYYY-MM-DD HH:mm:ss'),
          duration: bookContext.duration.asMinutes() // Полное количество минут (то есть, включая часы)
        }
      });
      router.push(`/login?expert=${expertId}`);
      return;
    }
    const { promise, reject, resolve } = createPromiseManipulator();
    try {
      toast.promise(promise, {
        loading: 'Бронируем...',
        success: <b>Успешно забронировано. Дождитесь принятия экспертом</b>,
        error: <b>Не получилось забронировать</b>,
      });
      await ClientService.book({
        expertId,
        scheduleRecordId: bookContext.rangeId,
        start: bookContext.start.format('YYYY-MM-DD HH:mm:ss'),
        fin: bookContext.start.add(bookContext.duration).format('YYYY-MM-DD HH:mm:ss'),
        clientMessage: 'Test test test',
        sessionType: 'VIDEO'
      });
      resolve();
      refetch();
    } catch {
      reject();
    } finally {
      setBookContext({});
      window.ym(100045421,'reachGoal','book');
    }
  }

  setTimeout(() => {
    scheduleSlider.init({
      prevButton: prevRef.current,
      nextButton: nextRef.current,
      wrapper: wrapperRef.current,
      train: trainRef.current,
    })
  }, 100);

  let finalyRateSum: number = 0;
  if (rate && bookContext.duration?.minutes()) {
    finalyRateSum = rate * bookContext.duration.minutes()
  }

  const isEnoughFunds = clientBalance !== undefined && clientBalance < finalyRateSum ? false : true

  return (
    <div {...otherProps}>
      <LocalizationProvider
        dateAdapter={AdapterDayjs}
        adapterLocale="ru"
      >
        <div>
          <h2 className="text-xl leading-none font-serif mb-4 flex justify-between">
            Расписание эксперта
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
          {Object.keys(hash).length === 0 && (
            <div>Расписания ещё нет</div>
          )}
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
                        if (isExpert()) {
                          return
                        }
                        // Если выбран сегодняшний день, то сразу ставим start на текущее время + 10 минут
                        // То есть, время начала в окне выбора времени будет сразу установлено на текущее + 10 минут
                        if (
                          dayjs(start).year() === dayjs().year()
                          &&
                          dayjs(start).month() === dayjs().month()
                          &&
                          dayjs(start).date() === dayjs().date()
                        ){
                          setBookContext({
                            rangeId: id,
                            min: dayjs(start),
                            max:dayjs(end),
                            start: dayjs(start).hour(dayjs().hour()).minute(dayjs().minute()).add(11, 'm')  ,
                            duration: dayjs.duration(10, 'm')
                          });
                          return
                        }
                        setBookContext({
                          rangeId: id,
                          min: dayjs(start),
                          max:dayjs(end),
                          start: dayjs(start),
                          duration: dayjs.duration(10, 'm')
                        });
                        setRemountTimeRangeKey(Math.random());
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
                key={remountTimeRangeKey}
                start={bookContext.start}
                duration={bookContext.duration || dayjs.duration(10, 'm')}
                error={bookContext.error}
                onChange={(start, duration) => {
                  // Если раньше текущего
                  if (start.isBefore(dayjs().add(10, 'm'))) {
                    setBookContext(context => ({
                      ...context,
                      error: 'Бронировать можно не раньше, чем за 10 минут до начала',
                    }));
                    return
                  }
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
              {finalyRateSum && (
                <div className="my-[22px] text-[#858493] text-sm">
                  Стоимость консультации
                  <div className="text-[#1E1D2B] text-[28px] font-serif mt-[6px]">
                    {finalyRateSum} ₽
                  </div>
                </div>
              )}
              {!isEnoughFunds && (
                <div className="leading-5 text-[#C36739] text-sm">
                  Не хватает средств<br />
                  <Link href="/profile" style={{textDecoration:'underline'}}>
                    Пополните баланс на {finalyRateSum-clientBalance!} ₽ в профиле
                  </Link>
                </div>
              )}
              <div className='text-[#858493] text-sm my-5'>
                Выберите длительность консультации - от 10 минут и более. Нажимая “Забронировать”,
                вы вносите депозит на счет в личном кабинете для бронирования сеанса.
                В случае отмены или досрочного завершения сеанса, средства вернутся в ваш личный кабинет.
              </div>
              <Button onClick={handleBook} disabled={Boolean(bookContext.error) || !isEnoughFunds}>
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

      <Toaster/>
    </div>
  )
}

export default ExpertCardSchedule
