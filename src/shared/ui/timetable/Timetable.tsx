'use client'

import clsx from 'clsx'
import { FC } from 'react'
import Image from 'next/image'
import al from '@/shared/assets/images/arrow-left.svg'
import ar from '@/shared/assets/images/arrow-right.svg'
import { Input, Button, /*Chips*/ } from '@/shared/ui'

interface IProps {
  className?: string
}

const Timetable:FC<IProps> = ({
  className,
}) => {
  return (
    <div className={clsx(
      'mb-10',
      className
    )}>
      <div className="mb-4 hidden md:flex justify-between">
        <h2 className="text-lg leading-none font-serif">
          Расписание эксперта
        </h2>
        <div className="flex">
          <Image src={al} alt="left" width={20} height={16} className="mr-4 cursor-pointer" />
          <Image src={ar} alt="left" width={20} height={16} className="mr-4 cursor-pointer" />
        </div>
      </div>

      <div className="
        mb-8
        pb-4
        w-full
        overflow-x-scroll
        md:overflow-hidden
      ">
        <div className="flex gap-[1.6%]">
          <div className="">
            <div className="leading-none font-semibold text-base mb-2">
              8 авг, чт
            </div>
            <div className="flex flex-col gap-4 text-center">
              <div className="bg-brand-violet text-sm text-nowrap text-white rounded-2xl py-2 px-3 font-semibold leading-none">Сейчас</div>
              <div className="bg-[#f2e8e0] text-sm text-nowrap rounded-2xl py-2 px-3 leading-none">16:00-18:00</div>
              <div className="bg-[#f2e8e0] text-sm text-nowrap rounded-2xl py-2 px-3 leading-none">21:00-23:00</div>
            </div>
          </div>
          <div className="">
            <div className="leading-none font-semibold text-base mb-2">
              9 авг, пт
            </div>
            <div className="flex flex-col gap-4 text-center">
              <div className="bg-brand-green text-white text-sm text-nowrap rounded-2xl py-2 px-3 leading-none">11:00-15:00</div>
              <div className="bg-[#f2e8e0] text-sm text-nowrap rounded-2xl py-2 px-3 leading-none">21:00-23:00</div>
            </div>
          </div>
          <div className="">
            <div className="leading-none font-semibold text-base mb-2">
              11 авг, вс
            </div>
            <div className="flex flex-col gap-4 text-center">
              <div className="bg-[#f2e8e0] text-sm text-nowrap rounded-2xl py-2 px-3 leading-none">11:00-15:00</div>
              <div className="bg-[#f2e8e0] text-sm text-nowrap rounded-2xl py-2 px-3 leading-none">21:00-23:00</div>
            </div>
          </div>
          <div className="md:hidden">
            <div className="leading-none font-semibold text-base mb-2">
              12 авг, пн
            </div>
            <div className="flex flex-col gap-4 text-center">
              <div className="bg-[#f2e8e0] text-sm text-nowrap rounded-2xl py-2 px-3 leading-none">10:00-14:00</div>
              <div className="bg-[#f2e8e0] text-sm text-nowrap rounded-2xl py-2 px-3 leading-none">16:00-18:00</div>
              <div className="bg-[#f2e8e0] text-sm text-nowrap rounded-2xl py-2 px-3 leading-none">21:00-23:00</div>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-[20px] leading-none font-serif mb-4">
        Детали сеанса
      </h2>

      <div className="bg-[#f2e8e0] p-4 rounded-xl">
        <div className="flex justify-between gap-4 max-w-96">
          <div>
            Начало сеанса<br />
            <Input onChange={() => {}} defaultValue="11:00" className="mt-1" />
          </div>
          <div>
            Длительность<br />
            <Input onChange={() => {}} defaultValue="00:30" className="mt-1"/>
          </div>
        </div>
        <div className="mt-[10px] mb-6 text-sm text-[#B59F7F]">Прекрасный выбор! Это время доступно.</div>

        <div className="text-[#858493] text-sm leading-none mb-2">Стоимость консультации</div>
        <div className="mb-5 text-[28px] leading-none text-brand-black font-serif">
          2 400, 00 ₽
        </div>

        <div className="text-[#858493] text-sm leading-4 mb-5">
          На следующем этапе вы вносите депозит на счет в личном кабинете для бронирования сеанса. В случае отмены или досрочного завершения сеанса, средства вернутся в ваш личный кабинет.
        </div>

        <Button>
          Забронировать
        </Button>
      </div>


      <h2 className="text-[20px] leading-none font-serif mt-4 mb-4">
        Напомнить о сеансе
      </h2>
      <div className="flex flex-wrap gap-4">
        <div className="
          bg-brand-green
          text-white
          cursor-pointer
          align-middle
          rounded-[50px]
          px-[15px] pt-[7px] pb-[9px]
          leading-none
          text-[15px]
          inline-block
          font-semibold
          text-nowrap
        ">
          Почта
        </div>

        <div className="
          cursor-pointer
          align-middle
          rounded-[50px]
          px-[15px] pt-[7px] pb-[9px]
          leading-none
          text-[15px]
          inline-block
          font-semibold
          text-nowrap
        ">
          SMS-сообщение
        </div>

        <div className="
          cursor-pointer
          rounded-[50px]
          align-middle
          px-[15px] pt-[7px] pb-[9px]
          leading-none
          text-[15px]
          inline-block
          font-semibold
          text-nowrap
        ">
          Почта
        </div>

        <div className="
          bg-brand-green
          text-white
          cursor-pointer
          align-middle
          rounded-[50px]
          px-[15px] pt-[7px] pb-[9px]
          leading-none
          text-[15px]
          inline-block
          font-semibold
          text-nowrap
        ">
          Telegram
        </div>
      </div>
    </div>
  )
}

export default Timetable
