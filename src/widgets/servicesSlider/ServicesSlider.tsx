"use client"
import { FC } from 'react'
import { Button, SwiperCard } from '@/shared/ui'
import clsx from 'clsx'


import slide1 from '@/shared/assets/images/slide1.svg'
import slide2 from '@/shared/assets/images/slide2.svg'
import slide3 from '@/shared/assets/images/slide3.svg'
import slide4 from '@/shared/assets/images/slide4.svg'

const data = [
  {
    id: 'd7s78f',
    title: 'Расклады Таро',
    subtitle: 'Онлайн-консультация',
    image: slide1,
    link: '/catalog?s=taro',
    background: '#f2e8e0',
    titleColor: '#1E1D2B',
    subtitleColor: '#858493',
  },
  {
    id: 'dsf8f8',
    title: 'Матрица судьбы',
    subtitle: 'Онлайн-консультация',
    image: slide2,
    link: '/catalog?s=matrix',
    background: '#e3d4c8',
    titleColor: '#1E1D2B',
    subtitleColor: '#858493',
  },
  {
    id: '8dsf8f',
    title: 'Натальная карта',
    subtitle: 'Онлайн-консультация',
    image: slide3,
    link: '/catalog?s=natal',
    background: '#b59f7f',
    titleColor: '#1E1D2B',
    subtitleColor: '#FCF9F7',
  },
  {
    id: '4dadff',
    title: 'Астрология',
    subtitle: 'Онлайн-консультация',
    image: slide4,
    link: '/catalog?s=astro',
    background: '#1e1d2b',
    titleColor: '#FCF9F7',
    subtitleColor: '#858493',
  },
]

interface IProps {
  className?: string
}

const ServicesSlider: FC<IProps> = ({ className = '' }) => {
  return (
    <div className={clsx(`
        overflow-hidden
        w-screen
        -mx-[16px]
        md:w-full
        md:mx-0
      `,
      className
    )}>
      <h2 className="text-xl font-serif mb-4 text-center md:hidden">
        Наши направления
      </h2>

      <div className="
        flex
        gap-4
      ">
        {data.map(({
          id,
          title,
          subtitle,
          image,
          link,
          background,
          titleColor,
          subtitleColor,
          // foreground,
        }) => {
          return (
            <SwiperCard
              key={id}
              background={background}
              titleColor={titleColor}
              subtitleColor={subtitleColor}
              title={title}
              subtitle={subtitle}
              image={image}
              link={link}
            />
          )
        })}
      </div>

      <Button secondary className="max-w-80 mx-auto mt-6">
        Получить консультацию
      </Button>
    </div>
  )
}

export default ServicesSlider
