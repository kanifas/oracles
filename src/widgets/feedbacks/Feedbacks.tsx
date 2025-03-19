import { FC } from 'react'
import { IFeedback } from '@/shared/types'
import { Feedback, Button } from '@/shared/ui'
import Image from 'next/image'
import star from '@/shared/assets/images/feedback-star.svg'

const data: IFeedback[] = [
  {
    id: 'ds3e2',
    name: 'Екатерина',
    time: '14 августа 2024',
    rating: 4.5,
    avatar: '',
    comment: 'Большое спасибо за четкие ответы на вопросы за минимальное время, без воды и лирики - для меня, как логика, это важно. Время лучше брать не менее 20 минут.',
  },
  {
    id: '34r3',
    name: 'Сабрина',
    time: '16 декабря 2023',
    rating: 4.5,
    avatar: '',
    comment: 'Деньги получила быстро, хотя читала, что на одобрение тратится много времени. Сам договор читала очень внимательно, никаких подозрительных пунктов не заметила.',
  },
]

const Feedbacks: FC = () => {
  return null;
  return (
    <div className="mt-10">
      <div className="
        flex
        justify-between
        mb-4
      ">
        <span className="
          text-lg
          text-black
          font-semibold
        ">
          208 отзывов
        </span>
        <span className="
          text-lg
          text-black
          font-semibold
        ">

          <span className="align-middle mr-[6px]">
            4.93
          </span>
          <Image
            alt=""
            src={star}
            width={20}
            height={20}
            className="inline align-middle relative -top-[2px]"
          />
        </span>
      </div>

      <div>
        {data.map(({
          id,
          name,
          rating,
          time,
          comment,
          avatar
        }, index) => (
          <Feedback
            key={id}
            name={name}
            rating={rating}
            time={time}
            avatar={avatar}
            comment={comment}
            className={index === 0 ? '' : 'mt-4'}
          />
        ))}
      </div>

      <Button secondary className="mt-4">
        Показать больше отзывов
      </Button>
    </div>
  )
}

export default Feedbacks
