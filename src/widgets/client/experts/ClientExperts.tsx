'use client'
import { FC } from 'react'
import { IClient } from '@/shared/types'

type IProps = Pick<IClient, 'experts'>

const ClientExperts: FC<IProps> = ({ /*experts,*/}) => {
  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Ваши эксперты
      </h2>
    
      <div className="text-[#858493] text-sm leading-4 mb-1">
        Здесь будут отображаться все эксперты, с которыми вы когда-либо консультировались в рамках сервиса.
      </div>     
    </div>
  )
}

export default ClientExperts
