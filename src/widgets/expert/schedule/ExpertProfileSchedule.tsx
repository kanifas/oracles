'use client'

import toast, { Toaster } from 'react-hot-toast';
import { FC, useState, useCallback, useRef, HTMLAttributes } from 'react';
import { Modal, Button, Icon } from '@/shared/ui';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { IExpertBook, IScheduleRecord } from '@/shared/types';

import dayjs, { Dayjs } from 'dayjs';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isBetween from 'dayjs/plugin/isBetween';
import isToday from 'dayjs/plugin/isToday';
import 'dayjs/locale/ru';
dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);
dayjs.extend(isBetween);
dayjs.extend(isToday);

import { createPromiseManipulator } from '@/shared/utils';
import scheduleSlider from './utils/scheduleSlider';

// import { toRoundedMinutes } from './utils/toRoundedMinutes';

import { ExpertService } from '@/shared/services';
import { ScheduleTimeRange } from './ui';
import BookingDetails from './BookingDetails';
import BookingCanceling from './BookingCanceling';

interface IProps extends HTMLAttributes<HTMLElement> {
  data?: IScheduleRecord[],
  expertId?: number,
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
      return -1;
    }
    return 1;
  })
};

// Среди разных кейсов, в один момент времени работаем с определенным типом объекта
// Это либо диапазон, либо бронь
// Кейсы такие:
// 1. Создать новый диапазон (если сегодняшний день, то старт это текущее время + 10 минут и до конца дня)
// 2. Создать новый диапазон (если будущие дни, тогда старт - начало дня и до конца)
// 3. Нажали на диапазон - можно его удалить или изменить время
// 4. Нажали на бронь (type: 'BROWSE_BOOK') - ее можно отменить
type TRangeContext = {
  id?: number
  type?: 'NEW_DAY' | 'NEW_RANGE' | 'EDIT_RANGE' | 'BROWSE_BOOK' | 'REJECT_BOOK'
  day?: Dayjs
  start?: Dayjs
  end?: Dayjs
  min?: Dayjs
  max?: Dayjs
  client?: IExpertBook['client']
  status?: IExpertBook['status']
  message?: string
  error?: string
}

const ExpertProfileSchedule: FC<IProps> = ({
  data = [],
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  expertId,
  ...otherProps
}) => {
  const prevRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trainRef = useRef<HTMLDivElement>(null);
  const [rangeContext, setRangeContext] = useState<TRangeContext>({});

  /*
    Делаем удобный хеш-объект
    Ключ - это дата дня YYYY-MM-DD. Это колонка дня
    В колонке записи со start и end, причем записью может быть интервал, а может быть бронь
   */
  const [hash, setHash] = useState<THash>(() => {
    const initedHash = data.reduce((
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
          ...item.books.map(book => ({...book, isBook: true}))
        );
      } else {
        acc[key].push(item);
      }
      return acc;
    }, {});

    // Сортировка по возрастанию
    Object.keys(initedHash).forEach(key => {
      initedHash[key] = sortRecords(initedHash[key]);
    });

    return initedHash
  });

  const handleSaveClick = useCallback(async () => {
    if (!rangeContext.day || !rangeContext.start || !rangeContext.end) {
      return
    }
    const { promise, reject, resolve } = createPromiseManipulator();
    try {
      toast.promise(promise, {
        loading: 'Сохраненяем новый интервал',
        success: <b>Интервал добавлен</b>,
        error: <b>Не получилось добавить интервал</b>,
      });
      await ExpertService.createScheduleRecord({
        start: rangeContext.start.format('YYYY-MM-DD HH:mm:ss'),
        end: rangeContext.end.format('YYYY-MM-DD HH:mm:ss'),
      });
      resolve();
    } catch {
      reject();
    } finally {
      setRangeContext({});
    }
  }, [rangeContext]);

  const deleteRange = async (rangeId: number) => {
    if (!rangeId) {
      return
    }
    const { promise, reject, resolve } = createPromiseManipulator();
    try {
      toast.promise(promise, {
        loading: 'Удаляем интервал...',
        success: <b>Интервал удалён</b>,
        error: <b>Не получилось удалить интервал</b>,
      });
      await ExpertService.deleteScheduleRecord(rangeId);
      resolve();

      const cloneHash = {...hash};
      for (const key of Object.keys(cloneHash)) {
        for (const { id } of cloneHash[key]) {
          if (id === rangeId) {
            cloneHash[key] = cloneHash[key].filter(rec => rec.id !== id);
            if (cloneHash[key].length === 0) {
              delete cloneHash[key]
            }
            setHash(cloneHash);
            return
          }
        }
      }
    } catch {
      reject();
    } finally {
      setRangeContext({});
    }
  };

  const handleAcceptBook = async (bookId: IExpertBook['id']) => {
    try {
      await ExpertService.acceptBook(bookId);
      toast.success('Заявка принята. Отобразится в разделе Консультации');
    } catch {
      toast.error('Ошибка принятия заявки');
    } finally {
      setRangeContext({});
    }
  };

  const handleCancelBook = async (bookId: IExpertBook['id'], message: string = '') => {
    try {
      await ExpertService.cancelBook(bookId, message);
      toast.success('Заявка отменена');
    } catch {
      toast.error('Ошибка отмены заявки');
    } finally {
      setRangeContext({});
    }
  };

  setTimeout(() => {
    scheduleSlider.init({
      prevButton: prevRef.current,
      nextButton: nextRef.current,
      wrapper: wrapperRef.current,
      train: trainRef.current,
    });
  }, 100);

  const closeCalendarModal = () => {
    setRangeContext({});
  };

  let modalTitle;

  if (rangeContext.type === 'NEW_DAY') {
    modalTitle = 'Выбирите день'
  }
  if (rangeContext.type === 'NEW_RANGE') {
    modalTitle = dayjs(rangeContext.day).locale('ru').format('DD MMM, dd') + ' - новый';
  }
  if (rangeContext.type === 'EDIT_RANGE') {
    modalTitle = `
      ${dayjs(rangeContext.day).locale('ru').format('DD MMM dd')}
      -
      ${dayjs(rangeContext.start).format('HH:mm')}-${dayjs(rangeContext.end).format('HH:mm')}
      `;
  }
  if (rangeContext.type === 'BROWSE_BOOK') {
    modalTitle = 'Детали бронирования';
  }
  if (rangeContext.type === 'REJECT_BOOK') {
    modalTitle = 'Отмена консультации';
  }

  return (
    <div {...otherProps}>
      <LocalizationProvider
        dateAdapter={AdapterDayjs}
        adapterLocale="ru"
      >
        <div>
          <h2 className="text-xl leading-none font-serif mb-4 flex justify-between">
            Расписание эксперта
            {Object.keys(hash).length > 2 && (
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
                  {hash[key].map(record => {
                    return (
                      <Button
                        key={record.start}
                        compact
                        className="text-sm leading-none"
                        style={{
                          color: record.isBook ? '#FCF9F7' : '#1E1D2B',
                          background: record.isBook && record.status === 'SUSPENDED' ? '#B09DCC'
                            : record.status === 'BOOKED' ? '#6D974C' : '#F0E7E1'
                        }}
                        onClick={() => {
                          if (record.isBook) {
                            setRangeContext({
                              id: record.id,
                              type: 'BROWSE_BOOK',
                              start: dayjs(record.start),
                              end: dayjs(record.end),
                              status: record.status,
                              client: record.client,
                            });
                          } else {
                            setRangeContext({
                              id: record.id,
                              type: 'EDIT_RANGE',
                              day: dayjs(key),
                              start: dayjs(record.start),
                              end: dayjs(record.end),
                            });
                          }
                        }}
                      >
                        {dayjs(record.start).format('HH:mm')}
                        {'-'}
                        {dayjs(record.end).format('HH:mm')}
                      </Button>
                    )
                  })}
                  <Button
                    className="leading-none"
                    outlined
                    compact
                    onClick={() => {
                      setRangeContext({ type: 'NEW_RANGE', day: dayjs(key) });
                    }}
                  >
                    +
                  </Button>
                </div>
              ))}

              <div className="flex flex-col gap-4 schedule-slider-frame">
                <div className="text-black font-semibold text-nowrap">
                  Новый день
                </div>
                <Button
                  secondary
                  compact
                  onClick={() => {
                    setRangeContext({ type: 'NEW_DAY' });
                  }}
                >
                  +
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Modal
          title={modalTitle}
          open={Boolean(rangeContext.type)}
          onClose={closeCalendarModal}
          titleBackground='#FCF9F7'
          contentBackground='#F0E7E1'
        >
          {rangeContext.type === 'NEW_DAY' && (
            <DateCalendar
              views={['day']}
              onChange={day => {
                setRangeContext({
                  type: 'NEW_RANGE',
                  day: day
                });
              }}
              //disablePast
              minDate={dayjs()}
            />
          )}
          {rangeContext.type === 'NEW_RANGE' && rangeContext.day && (
            <>
              <div className="px-4 pt-4">
                <ScheduleTimeRange
                  error={rangeContext.error}
                  start={rangeContext.day.isToday() ? dayjs() : rangeContext.day}
                  end={rangeContext.day.hour(23).minute(0)}
                  onChange={(start, end) => {
                    if (!rangeContext.day) {
                      return
                    }
                    if (rangeContext.day.isToday() && start.isBefore(dayjs().add(20, 'm'))) {
                      setRangeContext(context => ({...context, error: 'До начала меньше 20 минут'}));
                      return;
                    }
                    if (end.isBefore(start.add(1, 'h'))) {
                      setRangeContext(context => ({...context, error: 'Минимальный интервал 1 час'}));
                      return;
                    }

                    const key = rangeContext.day.format('YYYY-MM-DD');
                    if (hash[key]) {
                      const isIntersected = hash[key].some(record => {
                        return start.isAfter(record.start) && start.isBefore(record.end)
                          || end.isAfter(record.start) && end.isBefore(record.end)
                          || dayjs(record.start).isAfter(start) && dayjs(record.end).isBefore(end)
                      });
                      if (isIntersected) {
                        setRangeContext(context => ({...context, error: 'Новый диапазон захватывает другие'}));
                        return;
                      }
                    }
                    setRangeContext(context => ({...context, start, end, error: undefined}));
                  }}
                />
                <Button
                  compact
                  secondary
                  disabled={Boolean(rangeContext.error)}
                  style={{marginTop: 16, marginBottom: 16}}
                  onClick={handleSaveClick}
                >
                  Создать интервал
                </Button>
              </div>
            </>
          )}

          {rangeContext.type === 'EDIT_RANGE' && rangeContext.id && rangeContext.day && rangeContext.start && rangeContext.end && (
            <>
              <div className="px-4 pt-4">
                <ScheduleTimeRange
                  error={rangeContext.error}
                  start={rangeContext.start}
                  end={rangeContext.end}
                  onChange={(/*start, end*/) => {
                    // setRangeContext(context => ({...context, start, end, error: undefined}));
                  }}
                />
                <Button
                  compact
                  disabled={Boolean(rangeContext.error)}
                  style={{marginTop: 16, marginBottom: 16, background: '#1E1D2B', color: '#fff'}}
                  onClick={() => rangeContext.id && deleteRange(rangeContext.id)}
                >
                  Удалить интервал
                </Button>
              </div>
            </>
          )}

          {rangeContext.type === 'BROWSE_BOOK' && rangeContext.start && rangeContext.end && rangeContext.client && (
            <>
              <div className="px-4 pt-4">
                <BookingDetails
                  start={rangeContext.start}
                  end={rangeContext.end}
                  client={rangeContext.client}
                />
                <div className="my-4 flex justify-between items-center gap-4">
                  <div className='w-1/2'>
                    <Button
                      compact
                      style={{background: '#1E1D2B', color: '#fff'}}
                      onClick={() => {
                        setRangeContext(context => ({
                          ...context,
                          type: 'REJECT_BOOK'
                        }));
                      }}
                    >
                      Отменить
                    </Button>
                  </div>
                  <div className='w-1/2'>
                    <Button
                      compact
                      onClick={() => {
                        if (rangeContext.status === 'SUSPENDED') {
                          if (typeof rangeContext.id === 'number') {
                            handleAcceptBook(rangeContext.id)
                          }
                        } else {
                          setRangeContext({});
                        }
                      }}
                    >
                      {rangeContext.status === 'SUSPENDED' ? 'Принять' : 'Ok'}
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}

          {rangeContext.type === 'REJECT_BOOK' && rangeContext.start && rangeContext.end && rangeContext.client && (
            <>
              <div className="px-4 pt-4">
                <BookingCanceling
                  onChangeMessage={(message) => {
                    setRangeContext(context => ({
                      ...context,
                      message
                    }))
                  }}
                />

                <Button
                  compact
                  style={{background: '#1E1D2B', color: '#fff', marginBottom: 16}}
                  onClick={() => {
                    if (typeof rangeContext.id === 'number') {
                      handleCancelBook(rangeContext.id, rangeContext.message)
                    }
                  }}
                >
                  Отменить консультацию
                </Button>
              </div>
            </>
          )}
        </Modal>
      </LocalizationProvider>

      <Toaster/>
    </div>
  )
}

export default ExpertProfileSchedule
