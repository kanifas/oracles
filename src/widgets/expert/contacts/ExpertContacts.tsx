'use client'

import { FC } from 'react'
import { Input } from '@/shared/ui'
import { IExpert } from '@/shared/types'

type IProps = Pick<IExpert, 'phone' | 'email'>

const ExpertContacts:FC<IProps> = ({
  phone,
  email = ''
}) => {
  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Контактные данные
      </h2>

      <div className="bg-peach rounded-[10px] p-4">
        <h3 className="font-normal text-base leading-none mb-2">
          Телефон
        </h3>

        <Input disabled defaultValue={phone} onChange={()=>{}} />

        <h3 className="font-normal text-base leading-none mt-4 mb-2">
          Электронная почта
        </h3>
        <Input defaultValue={email} onChange={()=>{}} />
      </div>
    </div>
  )
}

export default ExpertContacts
