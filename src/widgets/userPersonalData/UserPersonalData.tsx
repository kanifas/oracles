import { FC } from 'react'
import {
  ExpertTeaser
} from '@/shared/ui'
import ava from '@/shared/assets/images/ava1.svg'

const userPersonal: FC = () => {
  return (
    <div>
      <h2 className="
        text-xl
        leading-none
        font-serif
        mb-4
      ">
        Персональные данные
      </h2>

      <div className="bg-peach rounded-[10px] p-4">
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
    </div>
  )
}

export default userPersonal
