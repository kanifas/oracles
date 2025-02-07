'use client'
import { FC } from 'react'
import { Button, Input } from '@/shared/ui'
import { IExpert } from '@/shared/types'

type IProps = Pick<IExpert,  'balance'>

const ExpertBalance: FC<IProps> = ({ /*balance*/ }) => {
  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Баланс аккаунта
      </h2>
    
      <div className="bg-peach p-4 rounded-[10px] mb-4">
        <div className="text-[#858493] text-sm leading-4 mb-1">
          Прямо сейчас на вашем счёте
        </div>

        <div className="text-[28px] font-normal font-serif mb-[18px]">
          0,00 ₽
        </div>

        <div className="">
          <div  className="text-base mb-2">Сумма пополнения</div>
          <Input onChange={() => {}} defaultValue="1 000 ₽" />
        </div>
      </div>

      <div className="flex justify-between">
        <Button secondary compact inline style={{width: '30%'}}>700 ₽</Button>
        <Button secondary compact inline style={{width: '30%'}}>1500 ₽</Button>
        <Button secondary compact inline style={{width: '30%'}}>4000 ₽</Button>
      </div>

      <Button className="mt-10" compact>Пополнить банковской картой</Button>
    </div>
  )
}

export default ExpertBalance
