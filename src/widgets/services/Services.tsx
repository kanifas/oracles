'use client'
import { FC, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/shared/ui'
import img1 from '@/shared/assets/images/landing-category-cards.svg'
import img2 from '@/shared/assets/images/landing-category-astro.svg'
import img3 from '@/shared/assets/images/landing-category-matrix.svg'
import img4 from '@/shared/assets/images/landing-category-numeric.svg'
import img5 from '@/shared/assets/images/landing-category-runes.svg'
import img6 from '@/shared/assets/images/landing-category-blocks.svg'
import img7 from '@/shared/assets/images/landing-category-notal.svg'
import img8 from '@/shared/assets/images/landing-category-psyho.svg'
import { link } from 'fs'
import CategoryCard from './CategoryCard'
import iconArrow from '@/shared/assets/images/Arrow_categ.svg'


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
    const list = [
      {
        link: '/experts?speciality=550',
        name: 'Астрология',
        // color:
      },
      {
        link: '/experts?speciality=569',
        name: 'Гадания',
      },
      {
        link: '/experts?speciality=654',
        name: 'Матрица судьбы',
      },
      {
        link: '/experts?speciality=677',
        name: 'Нумерология',
      },
      {
        link: '/experts?speciality=710',
        name: 'Экстрасенс',
      },
      {
        link: '/experts?speciality=717',
        name: 'Рунология',
      },
      {
        link: '/experts?speciality=452',
        name: 'Карты',
      },
    ]
    const index = getRandomInt(0, list.length)
    router.push(list[index].link)
  }
  
  const categories = [
    {
      title: 'Любовь и отношения',
      href: '/experts?speciality=453',
      bgColor: 'bg-[#9383A9]',
      textColor: 'text-[#FCF9F7]',
    },
    {
      title: 'Деньги и карьера',
      href: '/experts?speciality=479',
      bgColor: 'bg-[#DBCEBE]',
      textColor: 'text-[#1E1D2B]',
    },
    {
      title: 'Саморазвитие',
      href: '/experts?speciality=491',
      bgColor: 'bg-[#9CAB93]',
      textColor: 'text-[#FCF9F7]',
    },
    {
      title: 'Здоровье',
      href: '/experts?speciality=500',
      bgColor: 'bg-[#DFCDD2]',
      textColor: 'text-[#1E1D2B]',
    },
    {
      title: 'Семья',
      href: '/experts?speciality=508',
      bgColor: 'bg-[#C8B1A0]',
      textColor: 'text-[#1E1D2B]',
    },
    {
      title: 'Прочее',
      href: '/experts?speciality=514',
      bgColor: 'bg-[#686767]',
      textColor: 'text-[#FCF9F7]',
    },
  ]

  return (
    <div className={className}>
      <h2 className="text-2xl md:text-[28px] font-serif md:mb-[25px] mb-[17px] leading-none md:text-center">
        Категории
      </h2>

      <div className="md:grid md:grid-cols-3 md:gap-5">
        <div className="flex flex-col justify-between bg-[#F2E8E0] mb-4 md:mb-0 px-4 pb-4 pt-[22px] md:pt-[30px] rounded-[10px]">
          <div>
            <Button outlined inline href='/experts'>Направления</Button>
          </div>
          <div className="md:text-[17px] text-[#858493] text-[15px] md:leading-[20px] leading-[18px] my-5">
            Выберите интересующее направление, чтобы увидеть всех экпертов с данной специализацией, или же просто позвольте Фортуне выбрать за вас!
          </div>
          <Button
            secondary
            process={isButtonProcess}
            compact
            className="max-w-80 mx-auto w-full"
            onClick={randomChoose}
          >
            Мне повезет
          </Button>
        </div>
        <div className="flex flex-col gap-4 md:gap-5 mb-4 md:mb-0">
          {categories.slice(0, 3).map((category, index) => (
            <CategoryCard
              key={index}
              title={category.title}
              href={category.href}
              bgColor={category.bgColor}
              textColor={category.textColor}
            />
          ))}
        </div>
        <div className="flex flex-col gap-4 md:gap-5 mb-4 md:mb-0">
          {categories.slice(3, 7).map((category, index) => (
            <CategoryCard
              key={index}
              title={category.title}
              href={category.href}
              bgColor={category.bgColor}
              textColor={category.textColor}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Services
