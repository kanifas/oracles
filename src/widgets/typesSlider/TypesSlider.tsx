import { FC } from 'react'
import { Button } from '@/shared/ui'

import slide1 from '@/shared/assets/images/slide1.svg'
import slide2 from '@/shared/assets/images/slide2.svg'
import slide3 from '@/shared/assets/images/slide3.svg'
import slide4 from '@/shared/assets/images/slide4.svg'

const data = [
  {
    id: 'd7s78f',
    text: 'Марина Лунная',
    cover: slide1,
    link: 'Таролог, рунолог, психолог',
  },
]

interface IProps {
  className?: string
}

const TypesSlider: FC<IProps> = ({ className = '' }) => {
  return (
    <div className={className}>
      <h2 className="text-xl font-serif mb-4 text-center md:hidden">Наши направления</h2>
      <div className='h-52 bg-slate-400'></div>

      <Button className="max-w-80 mx-auto mt-6">
        Получить консультацию
      </Button>
    </div>
  )
}

export default TypesSlider
