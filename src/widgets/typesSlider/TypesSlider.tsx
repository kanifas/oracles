import { FC } from 'react'
import { Button } from '@/shared/ui'

import slide1 from '@/shared/assets/images/slide1.svg'
import slide2 from '@/shared/assets/images/slide2.svg'
import slide3 from '@/shared/assets/images/slide3.svg'
import slide4 from '@/shared/assets/images/slide4.svg'

const data = [
  {
    id: 'd7s78f',
    text: 'Расклады Таро',
    cover: slide1,
    link: '/catalog?s=taro',
    background: '#f2e8e0',
    foreground: 'black',
  },
  {
    id: 'dsf8f8',
    text: 'Матрица судьбы',
    cover: slide2,
    link: '/catalog?s=matrix',
    background: '#e3d4c8',
    foreground: 'black',
  },
  {
    id: '8dsf8f',
    text: 'Натальная карта',
    cover: slide3,
    link: '/catalog?s=natal',
    background: '#b59f7f',
    foreground: 'black',
  },
  {
    id: '4dadff',
    text: 'Астрология',
    cover: slide4,
    link: '/catalog?s=astro',
    background: '#1e1d2b',
    foreground: 'white',
  },
]

interface IProps {
  className?: string
}
console.log(data);

const TypesSlider: FC<IProps> = ({ className = '' }) => {
  return (
    <div className={className}>
      <h2 className="text-xl font-serif mb-4 text-center md:hidden">
        Наши направления
      </h2>

      <div className='h-52 bg-slate-400'></div>

      <Button className="max-w-80 mx-auto mt-6">
        Получить консультацию
      </Button>
    </div>
  )
}

export default TypesSlider
