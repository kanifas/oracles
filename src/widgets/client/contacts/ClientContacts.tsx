'use client'

import { FC } from 'react'
import { Input, Button } from '@/shared/ui'
import { IClient } from '@/shared/types'

type IProps = Pick<IClient, 'phone' | 'email'>

const ClientContacts:FC<IProps> = ({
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

        <Input defaultValue={phone} onChange={()=>{}} />

        <Button
          compact
          className="mt-4 mb-6"
          style={{ background: '#B59F7F', color: '#1E1D2B'}}
        >
          Изменить номер телефона
        </Button>

        <h3 className="font-normal text-base leading-none mb-2">
          Электронная почта
        </h3>

        <Input defaultValue={email} onChange={()=>{}} />
      </div>
    </div>
  )
}

export default ClientContacts
