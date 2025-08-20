'use client'

import { FC } from 'react';
import { IClientBook } from '@/shared/types';
import ClientFutureSessionCard from './ClientFutureSessionCard';

interface IProps {
  books: IClientBook[]
}

const ClientFutureSessions: FC<IProps> = ({ books }) => {
  const scheduledBooks: IClientBook[] = [];

  for (const book of books) {
    if (book.status === 'BOOKED' || book.status === 'SUSPENDED') {
      scheduledBooks.push(book)
    }
  }

  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Назначенные консультации
      </h2>

      {scheduledBooks.length === 0 && (
        <div className="text-[#858493] text-sm leading-4">
          В данный момент у вас нет забронированных консультаций.
        </div>
      )}

      {scheduledBooks.map(book => (
        <div className="mb-5" key={book.id}>
          <ClientFutureSessionCard book={book} />
        </div>
      ))}
    </div>
  )
}

export default ClientFutureSessions
