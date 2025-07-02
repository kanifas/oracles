import { FC } from 'react'
import { IFeedBack } from '@/shared/types'
import { Feedback, Button } from '@/shared/ui'
import Image from 'next/image'
import star from '@/shared/assets/images/feedback-star.svg'

const data: IFeedBack[] = [
  {
    id: 'ds3e2',
    date: '14 августа 2024',
    clientId: 'd78fyd8sf',
    rating: 4.5,
    published: true,
    text: 'Большое спасибо за четкие ответы на вопросы за минимальное время, без воды и лирики - для меня, как логика, это важно. Время лучше брать не менее 20 минут.',
  },
  {
    id: '34r3',
    clientId: 'gfgd8f',
    date: '16 декабря 2023',
    rating: 4.5,
    published: true,
    text: 'Деньги получила быстро, хотя читала, что на одобрение тратится много времени. Сам договор читала очень внимательно, никаких подозрительных пунктов не заметила.',
  },
]

const Feedbacks: FC = () => {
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
        {data.map(({ id, clientId, rating, date, text }, index) => (
          <Feedback
            key={id}
            rating={rating}
            date={date}
            clientId={clientId}
            text={text}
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
