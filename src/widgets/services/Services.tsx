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
import iconArrow from '@/shared/assets/images/external-arrow.svg'
import { link } from 'fs'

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
          <Link href="/experts?speciality=452" className="p-4 relative flex gap-4 justify-between items-center bg-[#686767] rounded-[10px] overflow-hidden">
            <h2 className="text-[22px] text-[#FCF9F7] leading-[24px] font-bold relative z-10">Карты</h2>
            <Image src={img1} width={104} height={100} alt='' className="absolute left-1/2 -ml-[44px]" />
            <Image src={iconArrow} width={50} height={50} alt='' className="relative z-10" />
          </Link>
          <Link href="/experts?speciality=550" className="p-4 relative flex gap-4 justify-between items-center bg-[#9383A9] rounded-[10px] overflow-hidden">
            <h2 className="text-[22px] text-[#FCF9F7] leading-[24px] font-bold relative z-10">Астрология</h2>
            <Image src={img2} width={112} height={110} alt='' className="absolute  z-0 left-1/2 -ml-[14px]" />
            <Image src={iconArrow} width={50} height={50} alt='' className="relative z-10" />
          </Link>
          <Link href="/experts?speciality=654" className="p-4 relative flex gap-4 justify-between items-center bg-[#DBCEBE] rounded-[10px] overflow-hidden">
            <h2 className="text-[22px] text-[#1E1D2B] leading-[24px] font-bold relative z-10">Матрица судьбы</h2>
            <Image src={img3} width={115} height={110} alt='' className="absolute z-0 -right-[5px]" />
            <Image src={iconArrow} width={50} height={50} alt='' className="relative z-10" />
          </Link>
          <Link href="/experts?speciality=677" className="p-4 relative flex gap-4 justify-between items-center bg-[#DFCDD2] rounded-[10px] overflow-hidden">
            <h2 className="text-[22px] text-[#1E1D2B] leading-[24px] font-bold relative z-10">Нумерология</h2>
            <Image src={img4} width={98} height={110} alt='' className="absolute z-0 left-1/2 ml-[12px]" />
            <Image src={iconArrow} width={50} height={50} alt='' className="relative z-10" />
          </Link>
        </div>

        <div className="flex flex-col gap-4 md:gap-5">
          <Link href="/experts?speciality=717" className="p-4 relative flex gap-4 justify-between items-center bg-[#C8B1A0] rounded-[10px] overflow-hidden">
            <h2 className="text-[22px] text-[#1E1D2B] leading-[24px] font-bold relative z-10">Руны</h2>
            <Image src={img5} width={104} height={100} alt='' className="absolute z-0 left-1/2 -ml-[46px]" />
            <Image src={iconArrow} width={50} height={50} alt='' className="relative z-10" />
          </Link>
          <Link href="/experts" className="p-4 relative flex gap-4 justify-between items-center bg-[#9CAB93] rounded-[10px] overflow-hidden">
            <h2 className="text-[22px] text-[#FCF9F7] leading-[24px] font-bold relative z-10">Диагностика и снятие блоков</h2>
            <Image src={img6} width={112} height={110} alt='' className="absolute z-0 left-1/2" />
            <Image src={iconArrow} width={50} height={50} alt='' className="relative z-10" />
          </Link>
          <Link href="/experts?speciality=452" className="p-4 relative flex gap-4 justify-between items-center bg-[#EBE7E5] rounded-[10px] overflow-hidden">
            <h2 className="text-[22px] text-[#1E1D2B] leading-[24px] font-bold relative z-10">Натальная карта</h2>
            <Image src={img7} width={105} height={110} alt='' className="absolute z-0 left-1/2 -ml-[10px]" />
            <Image src={iconArrow} width={50} height={50} alt='' className="relative z-10" />
          </Link>
          <Link href="/experts" className="p-4 relative flex gap-4 justify-between items-center bg-[#E0E1F2] rounded-[10px] overflow-hidden">
            <h2 className="text-[22px] text-[#1E1D2B] leading-[24px] font-bold relative z-10">Психосоматика</h2>
            <Image src={img8} width={110} height={110} alt='' className="absolute z-0 left-1/2 ml-[5px]" />
            <Image src={iconArrow} width={50} height={50} alt='' className="relative z-10" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Services
