import { FC } from 'react'
import { Button } from '@/shared/ui'
import { Card } from '@/shared/ui'
import img1 from '@/shared/assets/images/img1.svg'
import img2 from '@/shared/assets/images/img2.svg'
import img3 from '@/shared/assets/images/img3.svg'
import img4 from '@/shared/assets/images/img4.svg'

interface IProps {
  className?: string
}

const Types: FC<IProps> = ({ className = '' }) => {
  return (
    <div className={className}>
      <h2 className="text-xl md:text-2xl font-serif mb-4">Нам доверяют потому что:</h2>

      <div
        className="
          grid
          gap-4
          grid-cols-[repeat(2,minmax(156px,1fr))]
          md:grid-cols-4
          grid-rows-[208]
          auto-rows-[208]
          font-bold text-brand-black
        "
      >
        <Card
          text="Эксперты проходят проверку на компетенции"
          color={'#5c5652'}
          textColor="#FCF9F7"
          image={img1}
          textPosition="bottom"
          imagePosition={['16px', 'auto', 'auto', 'center']}
          className='aspect-ratio text-base leading-4'
        />
        <Card
          text="Нет прямых переводов “на карту”"
          color={'#ead7c7'}
          image={img2}
          imagePosition={['auto', 'auto', '-20px', '10px']}
          className='text-base leading-4'
        />
        <Card
          text="Гарантия качественной консультации"
          color={'#b59f7f'}
          image={img3}
          imagePosition={['auto', '10%', '10px', 'auto']}
          className='text-base leading-4'
        />
        <Card
          text="Анонимность и защита данных"
          color={'#f2e8e0'}
          image={img4}
          imagePosition={['0', 'auto', 'auto', 'center']}
          textPosition="bottom"
          className='text-base leading-4'
        />
      </div>

      <Button className="max-w-80 mx-auto mt-6">
        Получить консультацию
      </Button>
    </div>
  )
}

export default Types
