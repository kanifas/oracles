'use client'

import clsx from 'clsx';
import toast, { Toaster } from 'react-hot-toast';
import { FC, useState, useCallback, useRef, HTMLAttributes } from 'react';
import { Modal, Button } from '@/shared/ui';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
// import { TimeView } from '@mui/x-date-pickers/models'
import { IClientBook, IExpert, IScheduleRecord } from '@/shared/types';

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

const createRecordOnServer = async(schedule: Omit<IScheduleRecord, 'id'>) => {
  return ExpertService.createScheduleRecord(schedule);
};

// const updateRecordOnServer = async(id: IScheduleRecord['id']) => {
//   return ExpertService.updateScheduleRecord(id)
// }

const deleteRecordOnServer = async(id: IScheduleRecord['id']) => {
  return ExpertService.deleteScheduleRecord(id);
};

// Среди разных кейсов, в один момент времени работаем с определенным типом объекта
// Это либо диапазон, либо бронь
// Кейсы такие:
// 1. Создать новый диапазон (если сегодняшний день, то старт это текущее время + 10 минут и до конца дня)
// 2. Создать новый диапазон (если будущие дни, тогда старт - начало дня и до конца)
// 3. Нажали на диапазон - можно его удалить или изменить время (для этого min/max при расширении)
// 4. Нажали на бронь (type: 'BOOK') - ее можно отменить
type TRangeContext = {
  type?: 'NEW_DAY' | 'NEW_RANGE' | 'EDIT_RANGE' | 'BROWSE_BOOK'
  day?: Dayjs
  start?: Dayjs
  end?: Dayjs
  min?: Dayjs
  max?: Dayjs
  error?: string
  earlierChangingDisabled?: boolean
  laterChangingDisabled?: boolean
  target?: IScheduleRecord | IClientBook,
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
  const [date, setDate] = useState<Dayjs | null>(null);
  const [startTime, setStartTime] = useState<Dayjs | null>(null);
  const [endTime, setEndTime] = useState<Dayjs | null>(null);
  const [rangeContext, setRangeContext] = useState<TRangeContext>({});

  const [hash, setHash] = useState<Record<string, IScheduleRecord[]>>(() => {
    const initedHash = data.reduce((
      acc: Record<string, IScheduleRecord[]>,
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

  const closeCalendarModal = () => {
    setRangeContext({});
    setDate(null);
    setStartTime(null);
    setEndTime(null);
  };

  const closeEditorModal = () => {
  };

  const handleSaveClick = useCallback(async () => {
    if (!date || !startTime || !endTime) {
      return
    }
    const startDate = date.hour(startTime.hour()).minute(startTime.minute());
    const endDate = date.hour(endTime.hour()).minute(endTime.minute());
    const newRecord = {
      id: Math.random(),
      start: startDate.format('YYYY-MM-DD HH:mm:ss'),
      end: endDate.format('YYYY-MM-DD HH:mm:ss'),
    } as IScheduleRecord;
    const { promise, reject, resolve } = createPromiseManipulator();
    try {
      toast.promise(promise, {
        loading: 'Запись...',
        success: <b>Запись добавлена</b>,
        error: <b>Не получилось добавить</b>,
      });
      await createRecordOnServer({
        start: newRecord.start,
        end: newRecord.end,
        status: 'FREE',
        details: null,
      });
      resolve();
      setHash(currentHash => {
        const hashClone = {...currentHash};
        const key = date.format('YYYY-MM-DD');

        if (hashClone[key]) {
          hashClone[key] = [...hashClone[key], newRecord]
        } else {
          hashClone[key] = [newRecord]
        }
        // Сортировка по возрастанию
        hashClone[key] = sortRecords(hashClone[key]);
        return hashClone
      })
    } catch {
      reject()
    } finally {
      setDate(null);
      setStartTime(null);
      setEndTime(null);
    }
  }, [date, startTime, endTime]);

  const handleRangeButtonClick = useCallback((range: IScheduleRecord) => {
    setEditingRecord(range);
  }, []);

  const deleteSlot = async (recordId: number) => {
    if (!recordId) {
      return
    }
    const { promise, reject, resolve } = createPromiseManipulator();
    try {
      toast.promise(promise, {
        loading: 'Удаление...',
        success: <b>Запись удалена</b>,
        error: <b>Не получилось удалить</b>,
      });
      await deleteRecordOnServer(recordId);
      resolve();
      const cloneHash = {...hash};
      for (const key of Object.keys(cloneHash)) {
        for (const { id } of cloneHash[key]) {
          if (id === recordId) {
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
      setEditingRecord(null);
      setIsEditorModalOpen(false);
    }
  };

  const newTimeRangeClick = (dateString: string) => {
    setDate(dayjs(dateString));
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

  let modalTitle;

  if (rangeContext.type === 'NEW_DAY') {
    modalTitle = 'Выбирите день'
  }
  if (rangeContext.type === 'NEW_RANGE') {
    modalTitle = dayjs(rangeContext.day).locale('ru').format('DD MMM, dd') + ' - новый';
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
                  {hash[key].map(({ id, start, end, status, details }) => (
                    <Button
                      key={id}
                      compact
                      className={clsx(
                        "text-sm leading-none",
                      )}
                      style={{
                        color: status === 'SUSPENDED' ? '#1E1D2B' : (status === 'BOOKED' ? '#FCF9F7' : '#1E1D2B'),
                        background: status === 'SUSPENDED' ? '#B09DCC' : (status === 'BOOKED' ? '#6D974C' : '#F0E7E1')
                      }}
                      onClick={() => handleRangeButtonClick({id, start, end, status, details})}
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
                      setRangeContext({ type: 'NEW_RANGE', day: dayjs() });
                      newTimeRangeClick(key);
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
                    //console.log(start.format('YYYY MM DD HH:mm'), end.format('YYYY MM DD HH:mm'));
                    if (end.isBefore(start.add(1, 'h'))) {
                      setRangeContext(context => ({...context, error: 'Минимальный интервал 1 час'}));
                      return;
                    }
                    setRangeContext(context => ({...context, start, end, error: undefined}));
                    // if (end.isBefore(start)) {
                    //   setRangeContext(context => ({
                    //     ...context,
                    //     error: 'Завершение раньше начала'
                    //   }));
                    //   return;
                    // }
                    // // TODO проверить на правильность в колонке
                    // setRangeContext(context => ({
                    //   ...context,
                    //   start,
                    //   end,
                    //   error: undefined
                    // }));
                    // if (end) {
                    //   return;
                    // }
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
        </Modal>

        <Modal
          title={
            editingRecord?.status === 'FREE'
            ? (dayjs(editingRecord?.start).locale('ru').format('DD MMM dd')) + '-' + dayjs(editingRecord?.start).format('HH:mm') + '-' + dayjs(editingRecord?.end).format('HH:mm')
            : (
              editingRecord?.status === 'SUSPENDED' ? 'Заявка на консультацию' : 'Консультация'
            )
          }
          open={isEditorModalOpan}
          onClose={closeEditorModal}
        >
          {editingRecord?.status === 'FREE' && (
            <div className="p-4 bg-[#F0E7E1]">
              <div style={{padding: '48px 0 64px'}} className="text-center">
                Этот слот пока свободен
              </div>
              <Button
                compact
                outlined
                onClick={() => deleteSlot(editingRecord?.id)}
              >
                <svg style={{display: 'inline', marginRight:10, position: 'relative', top: -1}} width="17" height="20" viewBox="0 0 17 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15.8333 3.33333H13.25C13.0566 2.39284 12.5449 1.54779 11.801 0.940598C11.0572 0.333408 10.1268 0.0012121 9.16667 0L7.5 0C6.53983 0.0012121 5.60943 0.333408 4.86562 0.940598C4.12182 1.54779 3.61008 2.39284 3.41667 3.33333H0.833333C0.61232 3.33333 0.400358 3.42113 0.244078 3.57741C0.0877973 3.73369 0 3.94565 0 4.16667C0 4.38768 0.0877973 4.59964 0.244078 4.75592C0.400358 4.9122 0.61232 5 0.833333 5H1.66667V15.8333C1.66799 16.938 2.1074 17.997 2.88852 18.7781C3.66963 19.5593 4.72867 19.9987 5.83333 20H10.8333C11.938 19.9987 12.997 19.5593 13.7782 18.7781C14.5593 17.997 14.9987 16.938 15 15.8333V5H15.8333C16.0543 5 16.2663 4.9122 16.4226 4.75592C16.5789 4.59964 16.6667 4.38768 16.6667 4.16667C16.6667 3.94565 16.5789 3.73369 16.4226 3.57741C16.2663 3.42113 16.0543 3.33333 15.8333 3.33333ZM7.5 1.66667H9.16667C9.68356 1.6673 10.1876 1.82781 10.6097 2.1262C11.0317 2.42459 11.3512 2.84624 11.5242 3.33333H5.1425C5.31549 2.84624 5.63492 2.42459 6.05699 2.1262C6.47906 1.82781 6.9831 1.6673 7.5 1.66667ZM13.3333 15.8333C13.3333 16.4964 13.0699 17.1323 12.6011 17.6011C12.1323 18.0699 11.4964 18.3333 10.8333 18.3333H5.83333C5.17029 18.3333 4.53441 18.0699 4.06557 17.6011C3.59673 17.1323 3.33333 16.4964 3.33333 15.8333V5H13.3333V15.8333Z" fill="black"/>
                  <path d="M6.66536 15.0007C6.88638 15.0007 7.09834 14.9129 7.25462 14.7566C7.4109 14.6003 7.4987 14.3883 7.4987 14.1673V9.16732C7.4987 8.9463 7.4109 8.73434 7.25462 8.57806C7.09834 8.42178 6.88638 8.33398 6.66536 8.33398C6.44435 8.33398 6.23239 8.42178 6.07611 8.57806C5.91983 8.73434 5.83203 8.9463 5.83203 9.16732V14.1673C5.83203 14.3883 5.91983 14.6003 6.07611 14.7566C6.23239 14.9129 6.44435 15.0007 6.66536 15.0007Z" fill="black"/>
                  <path d="M10.0013 15.0007C10.2223 15.0007 10.4343 14.9129 10.5906 14.7566C10.7468 14.6003 10.8346 14.3883 10.8346 14.1673V9.16732C10.8346 8.9463 10.7468 8.73434 10.5906 8.57806C10.4343 8.42178 10.2223 8.33398 10.0013 8.33398C9.78029 8.33398 9.56833 8.42178 9.41205 8.57806C9.25577 8.73434 9.16797 8.9463 9.16797 9.16732V14.1673C9.16797 14.3883 9.25577 14.6003 9.41205 14.7566C9.56833 14.9129 9.78029 15.0007 10.0013 15.0007Z" fill="black"/>
                </svg>
                Удалить слот
              </Button>
            </div>
          )}
        </Modal>
      </LocalizationProvider>
      <Toaster/>
    </div>
  )
}

export default ExpertProfileSchedule
