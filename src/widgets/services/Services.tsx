'use client'
import { FC, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/shared/ui'
import { ServicesCard } from '@/shared/ui'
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

function getRandomInt(min: number, max: number) {
  const minCeiled = Math.ceil(min)
  const maxFloored = Math.floor(max)
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled)
}

const Services: FC<IProps> = ({ className = '' }) => {
  const router = useRouter()
  const [isButtonProcess, setIsButtonProcess] = useState(false)

  const randomChoose = async () => {
    setIsButtonProcess(true)
    await new Promise((r) => {setTimeout(r, 500)})
    const list = ['taro', 'astrology', 'matrix', 'numerology', 'runes', 'psychosomatics', 'natal', 'blocks']
    const index = getRandomInt(0, list.length)
    router.push(`/experts?tags=${list[index]}`)
  }

  return (
    <div className={className}>
      <h2 className="text-xl md:text-[28px] font-serif mb-[25px]">Выберите направление</h2>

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
        <ServicesCard
          tag="taro"
          text="Карты"
          textPosition="bottom"
          color="#F2E8E0"
          image={img5}
          imageWidth="82%"
          imagePosition={['5px', '10px', 'auto', 'auto']}
          className='aspect-square text-xl md:text-[28px] leading-5 md:leading-[30px] font-medium md:font-bold'
        />
        <ServicesCard
          tag="astrology"
          text="Астрология"
          color="#EBE6F1"
          image={img6}
          imagePosition={['center', 'auto', 'auto', 'center']}
          className='aspect-square text-xl md:text-[28px] leading-5 md:leading-[30px] font-medium md:font-bold'
        />
        <ServicesCard
          tag="matrix"
          text="Матрица судьбы"
          color="#897D9B"
          textColor="#FCF9F7"
          image={img7}
          textPosition="bottom"
          imagePosition={['20px', '20px', 'auto', 'auto']}
          className='aspect-square text-xl md:text-[28px] leading-5 md:leading-[30px] font-medium md:font-bold'
        />
        <ServicesCard
          tag="numerology"
          text="Нумерология"
          color="#BAB2A6"
          image={img8}
          textPosition="bottom"
          imagePosition={['25px', '25px', 'auto', 'auto']}
          className='aspect-square text-xl md:text-[28px] leading-5 md:leading-[30px] font-medium md:font-bold'
        />
        <ServicesCard
          tag="runes"
          text="Руны"
          color="#EBE6F1"
          image={img9}
          imagePosition={['16px', '16px', 'auto', 'auto']}
          className='aspect-square text-xl md:text-[28px] leading-5 md:leading-[30px] font-medium md:font-bold'
        />
        <ServicesCard
          tag="psychosomatics"
          text="Психосоматика"
          color="#AAA195"
          textColor="#FCF9F7"
          image={img10}
          imagePosition={['auto', '16px', '12px', 'auto']}
          className='aspect-square text-xl md:text-[28px] leading-5 md:leading-[30px] font-medium md:font-bold'
        />
        <ServicesCard
          tag="natal"
          text="Натальная карта"
          color="#9F9EC0"
          textColor="#FCF9F7"
          image={img11}
          textPosition="bottom"
          imagePosition={['10px', '10px', 'auto', 'auto']}
          className='aspect-square text-xl md:text-[28px] leading-5 md:leading-[30px] font-medium md:font-bold'
        />
        <ServicesCard
          tag="blocks"
          text="Диагностика и снятие блоков"
          color="#E1D1C5"
          image={img12}
          imagePosition={['auto', '16px', '-4px', 'auto']}
          className='aspect-square text-xl md:text-[28px] leading-5 md:leading-[30px] font-medium md:font-bold'
        />
      </div>

      <p className="text-gray-400 text-center mt-4">Не знаешь, что выбрать?</p>

      <Button
        secondary
        process={isButtonProcess}
        className="max-w-80 mx-auto mt-6"
        onClick={randomChoose}
      >
        Доверься судьбе
      </Button>
    </div>
  )
}

export default Services
