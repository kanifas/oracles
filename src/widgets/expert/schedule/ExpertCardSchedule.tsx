'use client'

import clsx from 'clsx';
import { FC, useState, useCallback, useRef, HTMLAttributes } from 'react';
// import { useCookies } from 'react-cookie'
import { Modal, Button, Icon } from '@/shared/ui';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { IScheduleRecord } from '@/shared/types';

import dayjs from 'dayjs';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isBetween from 'dayjs/plugin/isBetween';
import 'dayjs/locale/ru';
import scheduleSlider from './utils/scheduleSlider';
import BookingModal from './BookingModal';

dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);
dayjs.extend(isBetween);

interface IProps extends HTMLAttributes<HTMLElement> {
  data?: IScheduleRecord[]
  expertId?: string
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


const ExpertCardSchedule: FC<IProps> = ({
  data = [],
  expertId = '',
  ...otherProps
}) => {
  const prevRef = useRef<HTMLDivElement>(null)
  const nextRef = useRef<HTMLDivElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const trainRef = useRef<HTMLDivElement>(null)

  const [isEditorModalOpan, setIsEditorModalOpen] = useState(false)
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const [editingRecord, setEditingRecord] = useState<IScheduleRecord | null>(null)
  const [, setBookingRecordId] = useState<string | number>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('')

  // Берёт всю кучу записей
  // Собирает в колонки по дням
  const [hash, ] = useState<Record<string, IScheduleRecord[]>>(() => {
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
  })

  const closeEditorModal = () => {
    setEditingRecord(null)
    setIsEditorModalOpen(false)
  }

  const handleRangeButtonClick = useCallback((range: IScheduleRecord) => {
    setEditingRecord(range)
    setIsEditorModalOpen(true)
  }, [])

  // const bookSlot = async (recordId: string | number | undefined) => {
    // if (typeof recordId === undefined) {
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
    //       setEditingRecord(null)
    //       setIsEditorModalOpen(false)
    //       return
    //     }
    //   }
    // }
  // }

  const openBookingModal = (recordId: string | number | undefined) => {
    if (!recordId || !editingRecord) {
      return;
    }

    setBookingRecordId(recordId);
    const formattedDate = dayjs(editingRecord.start).locale('ru').format('DD MMM YYYY');
    const formattedTimeSlot = `${formattedDate}, ${dayjs(editingRecord.start).format('HH:mm')}-${dayjs(editingRecord.end).format('HH:mm')}`;

    setSelectedTimeSlot(formattedTimeSlot);
    setIsBookingModalOpen(true);
  };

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
                      style={{color: '#1E1D2B', background: '#F0E7E1'}}
                      onClick={() => handleRangeButtonClick({id, start, end})}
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

        <BookingModal
          open={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          timeSlot={selectedTimeSlot}
          expertId={expertId}
          recordId={editingRecord?.id || ''}
          price={2400.00}
        />
      </LocalizationProvider>
    </div>
  )
}

export default ExpertCardSchedule
