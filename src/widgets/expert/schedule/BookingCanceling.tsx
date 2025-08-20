import { FC } from 'react'

interface IProps  {
  onChangeMessage: (message: string) => void
}

const BookingCanceling:FC<IProps> = ({ onChangeMessage }) => {
  return (
    <div>
      <div className="leading-5">
        Сообщите почему вам пришлось отменить консультацию:
      </div>

      <div className="my-4">
        <textarea
          autoFocus
          className="border border-solid rounded-[10px] w-full p-4 min-h-28"
          onChange={event => onChangeMessage(event.target.value)}
        >
        </textarea>
      </div>
    </div>
  )
}

export default BookingCanceling