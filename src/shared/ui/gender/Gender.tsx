'use client'

import clsx from 'clsx'
import { FC, useEffect, useState } from 'react'
import { IClient } from '@/shared/types'
import {Icon} from "@/shared/ui";

interface IProps {
  value: IClient['sex']
  onChange: (value: IClient['sex']) => void
}

enum ESex {
  MALE = 'MALE',
  FEMALE = 'FEMALE'
}

const Gender:FC<IProps> = ({
  value,
  onChange = () => {}
}) => {
  const [choosenSex, setChoosenSex] = useState(value)
  useEffect(() => {
    setChoosenSex(value)
  }, [value])

  return (
    <div>
      <div className="font-normal text-center">Пол</div>

      <div className="flex gap-4 mt-[6px]">
        <div
          className={clsx(
            'w-10 h-10 rounded-3xl cursor-pointer flex justify-center items-center',
            choosenSex === ESex.MALE ? 'bg-[#b59f7f]' : 'bg-[#e1d1c5]'
          )}
          onClick={() => {
            const newValue = choosenSex === ESex.MALE ? null : ESex.MALE
            setChoosenSex(newValue)
            onChange(newValue)
          }}
        >
          <Icon
            type='sexmSVG'
            className={clsx(choosenSex === ESex.MALE && 'invert')}
          />
        </div>

        <div
          className={clsx(
            'w-10 h-10 rounded-3xl cursor-pointer flex justify-center items-center',
            choosenSex === ESex.FEMALE ? 'bg-[#b59f7f]' : 'bg-[#e1d1c5]'
          )}
          onClick={() => {
            const newValue = choosenSex === ESex.FEMALE ? null : ESex.FEMALE
            setChoosenSex(newValue)
            onChange(newValue)
          }}
        >
          <Icon
            type='sexfSVG'
            className={clsx(choosenSex === ESex.FEMALE && 'invert')}
          />
        </div>
      </div>
    </div>
  )
}

export default Gender
