import { FC } from 'react'
import Image from "next/image";
import { Button } from '@/shared/ui'
import completedIcon from '@/shared/assets/images/completed.svg'

interface IProps {
  className?: string
}

const Trusts: FC<IProps> = ({ className = '' }) => {
  return (
    <div className={className}>
      <div className="flex flex-col md:flex-row gap-5">
        <div className="
          rounded-[10px]
          bg-[#F3EEEA]
          relative
          overflow-hidden
          px-[13px]
          pt-[14px]
          pb-[16px]
          md:pt-[25px]
          md:pb-[40px]
        ">
          <h3 className="text-[#1E1D2B] text-xl leading-6 font-serif mb-[13px]">
            Высококлассные эксперты
          </h3>
          <div className="text-[#858493] text-base leading-5">
            Все эксперты проходят тщательную проверку компетенций
          </div>
          <Image
            className="-right-[10px] -bottom-[10px] absolute"
            src={completedIcon}
            alt=""
            width={52}
            height={52}
          />
        </div>

        <div className="
          rounded-[10px]
          bg-[#F3EEEA]
          relative
          overflow-hidden
          px-[13px]
          pt-[14px]
          pb-[16px]
          md:pt-[25px]
          md:pb-[40px]
        ">
          <h3 className="text-[#1E1D2B] text-xl leading-6 font-serif mb-[13px]">
            Безопасная оплата
          </h3>
          <div className="text-[#858493] text-base leading-5">
            Оплата только внутри сервиса, без прямых переводов “на карту” 
          </div>
          <Image
            className="-right-[10px] -bottom-[10px] absolute"
            src={completedIcon}
            alt=""
            width={52}
            height={52}
          />
        </div>

        <div className="
          rounded-[10px]
          bg-[#F3EEEA]
          relative
          overflow-hidden
          px-[13px]
          pt-[14px]
          pb-[16px]
          md:pt-[25px]
          md:pb-[40px]
        ">
          <h3 className="text-[#1E1D2B] text-xl leading-6 font-serif mb-[13px]">
            Качественные консультации
          </h3>
          <div className="text-[#858493] text-base leading-5">
            Мы гарантируем качество консультации и вернем деньги в противном случае
          </div>
          <Image
            className="-right-[10px] -bottom-[10px] absolute"
            src={completedIcon}
            alt=""
            width={52}
            height={52}
          />
        </div>

        <div className="
          rounded-[10px]
          bg-[#F3EEEA]
          relative
          overflow-hidden
          px-[13px]
          pt-[14px]
          pb-[16px]
          md:pt-[25px]
          md:pb-[40px]
        ">
          <h3 className="text-[#1E1D2B] text-xl leading-6 font-serif mb-[13px]">
            Анонимность и конфиденциальность
          </h3>
          <div className="text-[#858493] text-base leading-5">
            Даем возможность общаться анонимно и не записываем консультации
          </div>
          <Image
            className="-right-[10px] -bottom-[10px] absolute"
            src={completedIcon}
            alt=""
            width={52}
            height={52}
          />
        </div>
      </div>        

      <Button className="md:max-w-80 mx-auto mt-[25px] md:mt-10 md:hidden" href="/profile">
        Забронировать консультацию
      </Button>
    </div>
  )
}

export default Trusts
