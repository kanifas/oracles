'use client'

import clsx from 'clsx';
import { FC, useState, useCallback, useRef, HTMLAttributes } from 'react';
// import { useCookies } from 'react-cookie'
import { Modal, Button } from '@/shared/ui';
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
    if (dayjs(recordA.range.start).isBefore(recordB.range.start)) {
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
      const key = dayjs(item.range.start).format('YYYY-MM-DD');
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
                </div>
              ))}
            </div>
          </div>
        </div>

        <Modal
          title={
            editingRecord?.status === 'FREE'
            ? (dayjs(editingRecord?.start).locale('ru').format('DD MMM dd')) + '-' + dayjs(editingRecord?.start).format('HH:mm') + '-' + dayjs(editingRecord?.end).format('HH:mm')
            : (editingRecord?.status === 'SUSPENDED' ? 'Слот зарезервирован' : 'Забронировано')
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
                onClick={() => openBookingModal(editingRecord?.id)}
              >
                Забронировать
              </Button>
            </div>
          )}
        </Modal>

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
