import { FC } from 'react'
import { Button, Icon } from '@/shared/ui'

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
          <Icon
            className="-right-[10px] -bottom-[10px] absolute"
            type='completedIcon'
            color='none'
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
          <Icon
            className="-right-[10px] -bottom-[10px] absolute"
            type='completedIcon'
            color='none'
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
          <Icon
            className="-right-[10px] -bottom-[10px] absolute"
            type='completedIcon'
            color='none'/>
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
          <Icon
            className="-right-[10px] -bottom-[10px] absolute"
            type='completedIcon'
            color='none'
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
