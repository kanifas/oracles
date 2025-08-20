'use client'

import { FC } from 'react';
import { IExpert, IExpertBook } from '@/shared/types';
import CommingRequestCard from './CommingRequestCard';

interface IProps {
  schedule: IExpert['schedule'],
  refetch?: () => void,
}

const ExpertCommingRequests: FC<IProps> = ({
  schedule,
  refetch,
}) => {
  const bookRequests: IExpertBook[] = [];

  for (const { books } of schedule) {
    if (!books || books.length === 0) {
      continue
    }
    books.forEach(book => {
      if (book.status === 'SUSPENDED') {
        bookRequests.push(book)
      }
    });
  }

  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Заявки на консультацию
      </h2>

      {bookRequests.length === 0 && (
        <div className="text-[#858493] text-sm leading-4">
          В данный момент у вас нет забронированных консультаций.
        </div>
      )}

      {bookRequests.map(book => (
        <div className="mb-5" key={book.id}>
          <CommingRequestCard book={book} refetch={refetch} />
        </div>
      ))}
    </div>
  )
}

export default ExpertCommingRequests
