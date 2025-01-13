'use client'

import { FC } from 'react'
import {
  Input,
} from '@/shared/ui'
// import Image from 'next/image'

const userPersonal: FC = () => {
  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Контактные данные
      </h2>

      <div className="bg-peach rounded-[10px] p-4">
        <Input onChange={()=>{}} />
      </div>
    </div>
  )
}

export default userPersonal
