'use client'

import clsx from 'clsx';
import toast, { Toaster } from 'react-hot-toast';
import { FC, useState, useCallback, useRef, HTMLAttributes } from 'react';
import { Modal, Button } from '@/shared/ui';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
// import { TimeView } from '@mui/x-date-pickers/models'
import { IClientBook, IExpertBook, IExpert, IScheduleRecord } from '@/shared/types';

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

import { toRoundedMinutes } from './utils/toRoundedMinutes';

import { ExpertService } from '@/shared/services';
import { ScheduleTimeRange } from './ui';

interface IProps extends HTMLAttributes<HTMLElement> {
  data?: IScheduleRecord[],
  expertId?: number,
}

// Сортировка записей в столбце
const sortRecords = (records: IScheduleRecord[]) => {
  return records.toSorted((recordA, recordB) => {
    if (dayjs(recordA.start).isBefore(recordB.start)) {
      return -1;
    }
    return 1;
  })
};

const updateRecordOnServer = async(id: IScheduleRecord['id']) => {
  return ExpertService.updateScheduleRecord(id)
}

// Среди разных кейсов, в один момент времени работаем с определенным типом объекта
// Это либо диапазон, либо бронь
// Кейсы такие:
// 1. Создать новый диапазон (если сегодняшний день, то старт это текущее время + 10 минут и до конца дня)
// 2. Создать новый диапазон (если будущие дни, тогда старт - начало дня и до конца)
// 3. Нажали на диапазон - можно его удалить или изменить время (для этого min/max при расширении)
// 4. Нажали на бронь (type: 'BOOK') - ее можно отменить
type TRangeContext = {
  id?: number
  type?: 'NEW_DAY' | 'NEW_RANGE' | 'EDIT_RANGE' | 'BROWSE_BOOK' | 'REJECT_BOOK'
  day?: Dayjs
  start?: Dayjs
  end?: Dayjs
  min?: Dayjs
  max?: Dayjs
  book?: IExpertBook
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
  const [isEditorModalOpan, setIsEditorModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<IScheduleRecord | null>(null);
  const [rangeContext, setRangeContext] = useState<TRangeContext>({});

  interface THashRecord extends Omit<IScheduleRecord, 'books'> {
    book?: IExpertBook
  };

  const [hash, setHash] = useState<Record<string, THashRecord[]>>(() => {
    const initedHash = data.reduce((
      acc: Record<string, THashRecord[]>,
      item: IScheduleRecord
    ) => {
      const key = dayjs(item.start).format('YYYY-MM-DD');
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(item);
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
      setHash(currentHash => {
        const hashClone = {...currentHash};
        if (rangeContext.day && rangeContext.start && rangeContext.end) {
          const key = rangeContext.day.format('YYYY-MM-DD');
          if (!hashClone[key]) {
            hashClone[key] = [{
              id: Math.random(),
              start: rangeContext.start.format('YYYY-MM-DD HH:mm:ss'),
              end: rangeContext.end.format('YYYY-MM-DD HH:mm:ss'),
            }]
          } else {
            hashClone[key] = [
              ...hashClone[key],
              {
                id: Math.random(),
                start: rangeContext.start.format('YYYY-MM-DD HH:mm:ss'),
                end: rangeContext.end.format('YYYY-MM-DD HH:mm:ss'),
              }
            ]
          }
          // Сортировка по возрастанию
          hashClone[key] = sortRecords(hashClone[key]);
        }
        return hashClone
      });
    } catch {
      reject()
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

  setTimeout(() => {
    scheduleSlider.init({
      prevButton: prevRef.current,
      nextButton: nextRef.current,
      wrapper: wrapperRef.current,
      train: trainRef.current,
    });
  }, 100);

  const onRangeClick = (range: IExpert['schedule'][0]) => {

  }

  const onBookClick = (book: IScheduleRecord['books'][0]) => {

  }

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
                  <svg width="20" height="16" viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.293104 8.70711C-0.0974197 8.31658 -0.0974197 7.68342 0.293104 7.29289L6.65707 0.928932C7.04759 0.538408 7.68076 0.538408 8.07128 0.928932C8.4618 1.31946 8.4618 1.95262 8.07128 2.34315L2.41442 8L8.07128 13.6569C8.4618 14.0474 8.4618 14.6805 8.07128 15.0711C7.68076 15.4616 7.04759 15.4616 6.65707 15.0711L0.293104 8.70711ZM19.7266 9H1.00021V7H19.7266V9Z" fill="#1E1D2B"/>
                  </svg>
                </div>
                <div ref={nextRef} className='cursor-pointer'>
                  <svg width="20" height="16" viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19.4335 8.70711C19.824 8.31658 19.824 7.68342 19.4335 7.29289L13.0695 0.928932C12.679 0.538408 12.0458 0.538408 11.6553 0.928932C11.2648 1.31946 11.2648 1.95262 11.6553 2.34315L17.3121 8L11.6553 13.6569C11.2648 14.0474 11.2648 14.6805 11.6553 15.0711C12.0458 15.4616 12.679 15.4616 13.0695 15.0711L19.4335 8.70711ZM0 9H18.7264V7H0V9Z" fill="#1E1D2B"/>
                  </svg>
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
                  {hash[key].map(({ id, start, end, book }) => (
                    <Button
                      key={id}
                      compact
                      className="text-sm leading-none"
                      style={{
                        color: book && (book.status === 'SUSPENDED' || book.status === 'BOOKED') ? '#FCF9F7' : '#1E1D2B',
                        background: book && book.status === 'SUSPENDED' ? '#B09DCC'
                          : book ? '#6D974C' : '#F0E7E1'
                      }}
                      onClick={() => {
                        if (book) {
                          setRangeContext({ type: 'BROWSE_BOOK', book });
                        } else {
                          setRangeContext({
                            id,
                            type: 'EDIT_RANGE',
                            day: dayjs(key),
                            start: dayjs(start),
                            end: dayjs(end)
                          });
                        }
                      }}
                    >
                      {dayjs(start).format('HH:mm')}
                      {'-'}
                      {dayjs(end).format('HH:mm')}
                    </Button>
                  ))}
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
                  end={rangeContext.day.hour(23).minute(59)}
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
                  onChange={(start, end) => {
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
        </Modal>
      </LocalizationProvider>

      <Toaster/>
    </div>
  )
}

export default ExpertProfileSchedule
