'use client'
import clsx from 'clsx'
import { useState } from "react"
import Image from "next/image";
import Link from 'next/link'
import { Button, Timetable, ExpertTeaser } from '@/shared/ui'
import logo from '@/shared/assets/images/logo.svg'
import close from '@/shared/assets/images/close-modal.svg'
import ava from '@/shared/assets/images/ava1.svg'

const GetConsultMobile = () => {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className="md:hidden">
      <div className={
        clsx(
          'fixed left-0 top-0 w-screen h-screen bg-white z-20 px-4 overflow-y-auto',
          isOpen ? 'block' : 'hidden'
        )}>
        <header className="py-4 flex justify-between items-center">
          <Link href="/">
            <Image
              src={logo}
              alt="Oracles.ru"
              priority
            />
          </Link>

          <Image
            className="p-1"
            onClick={() => setIsOpen(false)}
            src={close}
            alt="alt"
            width={20}
            height={20}
          />
        </header>

        <h2 className="text-[20px] leading-none font-serif mt-4 mb-4">
          Бронирование сеанса
        </h2>

        <div className="mb-7">
          <ExpertTeaser
            id="gf98dfg9fd"
            avatar={ava}
            name="Марина Лунная"
            achievements=''
            isOnline
            compact
            sign="Таролог, рунолог, психолог"
            withButton={false}
          />
        </div>

        <Timetable />

        <Button secondary>
          Забронировать
        </Button>

        <br /><br /><br />
      </div>

      <Button
        className={clsx(`
          px-6 font-bold md:hidden fixed bottom-4 left-4 right-4 z-30`,
          isOpen && 'hidden'
        )}
        onClick={() => setIsOpen(true)}
      >
        Получить консультацию
      </Button>
    </div>
  )
}

export default GetConsultMobile
