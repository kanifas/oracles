import { FC } from 'react'
import { Button } from '@/shared/ui'
import { Card } from '@/shared/ui'
import img5 from '@/shared/assets/images/img5.svg'
import img6 from '@/shared/assets/images/img6.svg'
import img7 from '@/shared/assets/images/img7.svg'
import img8 from '@/shared/assets/images/img8.svg'
import img9 from '@/shared/assets/images/img9.svg'
import img10 from '@/shared/assets/images/img10.svg'
import img11 from '@/shared/assets/images/img11.svg'
import img12 from '@/shared/assets/images/img12.svg'

interface IProps {
  className?: string
}

const Services: FC<IProps> = ({ className = '' }) => {
  return (
    <div className={className}>
      <h2 className="text-xl md:text-2xl font-serif mb-4">Выберите направление</h2>

      <div
        className="
          grid
          gap-4
          grid-cols-[repeat(2,minmax(156px,1fr))]
          col2:grid-cols-3
          md:grid-cols-4
          font-bold text-brand-black
        "
      >
        <Card
          tag="taro"
          text="Таро"
          imageWidth="72%"
          color="#e1d1c5"
          image={img5}
          textPosition="bottom"
          imagePosition={['5px', '10px', 'auto', 'auto']}
          className='aspect-square text-xl md:text-[28px] leading-5 md:leading-[30px] font-medium md:font-bold'
        />
        <Card
          tag="astrology"
          text="Астрология"
          color="#f2e8e0"
          image={img6}
          imagePosition={['16px', '16px', 'auto', 'auto']}
          className='aspect-square text-xl md:text-[28px] leading-5 md:leading-[30px] font-medium md:font-bold'
        />
        <Card
          tag="matrix"
          text="Матрица судьбы"
          textColor="#FCF9F7"
          color="#5c5652"
          image={img7}
          textPosition="bottom"
          imagePosition={['auto', '20px', '-20px', 'auto']}
          className='aspect-square text-xl md:text-[28px] leading-5 md:leading-[30px] font-medium md:font-bold'
        />
        <Card
          tag="numerology"
          text="Нумерология"
          color="#c1ae91"
          image={img8}
          textPosition="bottom"
          imagePosition={['16px', 'auto', 'auto', '16px']}
          className='aspect-square text-xl md:text-[28px] leading-5 md:leading-[30px] font-medium md:font-bold'
        />
        <Card
          tag="runes"
          text="Руны"
          color="#f2e8e0"
          image={img9}
          imagePosition={['16px', '16px', 'auto', 'auto']}
          className='aspect-square text-xl md:text-[28px] leading-5 md:leading-[30px] font-medium md:font-bold'
        />
        <Card
          tag="psychosomatics"
          text="Психосоматика"
          textColor="#FCF9F7"
          color="#6f6964"
          image={img10}
          imagePosition={['auto', '16px', '12px', 'auto']}
          className='aspect-square text-xl md:text-[28px] leading-5 md:leading-[30px] font-medium md:font-bold'
        />
        <Card
          tag="natal"
          text="Натальная карта"
          textColor="#FCF9F7"
          color="#b59f7f"
          image={img11}
          textPosition="bottom"
          imagePosition={['10px', '10px', 'auto', 'auto']}
          className='aspect-square text-xl md:text-[28px] leading-5 md:leading-[30px] font-medium md:font-bold'
        />
        <Card
          tag="blocks"
          text="Диагностика и снятие блоков"
          color="#e1d1c5"
          image={img12}
          imagePosition={['auto', '16px', '-4px', 'auto']}
          className='aspect-square text-xl md:text-[28px] leading-5 md:leading-[30px] font-medium md:font-bold'
        />
      </div>

      <p className="text-gray-400 text-center mt-4">Не знаешь, что выбрать?</p>

      <Button secondary className="max-w-80 mx-auto mt-6">
        Доверься судьбе
      </Button>
    </div>
  )
}

export default Services
