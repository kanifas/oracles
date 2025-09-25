'use client'

import toast, { Toaster } from 'react-hot-toast';
import { Dayjs } from 'dayjs';
import { FC, useState, HTMLAttributes } from 'react';
import Image from "next/image";
import logo from '@/shared/assets/images/logo.svg'
import { Button, Icon, Rating } from '@/shared/ui';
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

import { createPromiseManipulator, isExpert } from '@/shared/utils';
// import BookingModal from './BookingModal';
import { ClientService, ExpertService } from '@/shared/services';
import { BookingTimeRange } from './ui';
import Avatar, {FetchAvatar} from "@/shared/ui/avatar/Avatar";
import defaultAvatar from '@/shared/assets/images/account_default_avatar.svg'

interface IProps extends HTMLAttributes<HTMLElement> {
  data: IScheduleRecord[]
  rate: number,
  rating?: number,
  expertId: number,
  expertName: string,
  onClose: () => void,
  refetch?: () => void,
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
  rating,
  expertId,
  expertName,
  onClose,
  refetch = () => {},
  ...otherProps
}) => {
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

  const handleBook = async () => {
    if (!bookContext?.rangeId || !bookContext.start || !bookContext.duration) {
      return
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
    }
  }

  let finalyRateSum: number = 0;
  if (rate && bookContext.duration?.minutes()) {
    finalyRateSum = rate * bookContext.duration.minutes()
  }

  return (
    <div
      className='fixed left-0 top-0 w-screen h-screen bg-white z-20 px-4 overflow-y-auto'
      {...otherProps}
    >
      <header className="pt-4 mb-[50px] flex justify-between items-center">
        <Image
          src={logo}
          alt="Oracles.ru"
          priority
        />

        <div onClick={onClose} className="h-8 w-8 flex items-center justify-center bg-[#F0E7E1] rounded-[40px]">
          <Icon
            type='cross'
            size={10}
            color='#000'
          />
        </div>
      </header>

      <h2 className="font-serif text-xl mb-4">
        Бронирование сеанса
      </h2>

      <div className="flex gap-4 mb-7 bg-[#F0E7E1] p-4 rounded-[10px]">
        <div className="flex justify-center items-center w-[100px] h-[100px] rounded-[10px]" style={{border: '1px solid #555'}}>
          <Avatar
            style={{
              minWidth: 100,
              minHeight: 100,
            }}
            className='rounded-[10px] '
            imageSetting={{alt: `expert_${expertId}`, defaultImg: defaultAvatar}}
            fetchSetting={
              {
                fetch: ExpertService.getAvatarById as FetchAvatar,
                id: expertId,
                queryParams: {
                  queryKey: ['expertsAvatar', expertId]
                },
              }}
          />
        </div>
        <div className="flex flex-col justify-between">
          {!!rating && <Rating value={rating} compact />}
          <div>
            <div className="font-serif text-lg leading-none">
              {expertName}
            </div>
            <div className="text-[#858493] text-sm leading-none">
              Таролог
            </div>
          </div>
          <div className="self-start text-[#6D5390] font-serif px-[8px] pt-[5px] pb-[4px] leading-none rounded-3xl text-[14px] border border-solid border-[#6D5390]">
            {rate}{' '}₽/мин
          </div>
        </div>
      </div>

      <LocalizationProvider
        dateAdapter={AdapterDayjs}
        adapterLocale="ru"
      >
        <div>
          <div className="overflow-x-scroll w-full py-4">
            <div className="flex flex-nowrap gap-4">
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

      <Toaster/>
    </div>
  )
}

export default ExpertCardSchedule
