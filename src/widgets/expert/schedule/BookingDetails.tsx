import React, { FC } from 'react'
import dayjs, { Dayjs } from 'dayjs';
import durationPlugin from 'dayjs/plugin/duration';
import 'dayjs/locale/ru';
import { IExpertBook } from '@/shared/types';
import { Icon } from '@/shared/ui';

dayjs.extend(durationPlugin);

interface IProps  {
  start: Dayjs
  end: Dayjs
  client: IExpertBook['client']
}

const BookingDetails:FC<IProps> = ({
  start,
  end,
  client: {
    name,
    birthday,
    message,
  },
}) => {
  const shortedName = name.split(' ')[0] + ' ' + name.split(' ')[1].slice(0,1) + '.';

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <div className="text-[#858493] text-sm leading-none">
          {start.locale('ru').format('DD MMMM YYYY')}
          {' '}в{' '}
          {start.format('HH:mm')}
        </div>
        <div className="text-[#F0E7E1] text-[12px] leading-none px-[10px] pt-[7px] pb-[6px] bg-[#6D974C] rounded-3xl">
          ВИДЕО
        </div>
      </div>

      <div className="flex justify-between mb-4">
        <div className="flex justify-between items-center gap-4">
          <Icon type='anonym' color='#1E1D2B' />
          <div>
            <div className="font-serif">
              {shortedName}
            </div>
            <div className="text-[#858493] text-sm leading-none">
              {dayjs().year() - dayjs(birthday).year()}
              {' '}лет
            </div>
          </div>
        </div>
        <div className="font-serif">
          {dayjs.duration(end.diff(start)).format('mm')}
          {' '}
          минут
        </div>
      </div>

      <div className="text-sm">
        {message}
      </div>
    </div>
  )
}

export default BookingDetails