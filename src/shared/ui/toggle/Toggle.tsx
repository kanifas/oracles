'use client'

import { FC, useState } from 'react'

interface IProps {
  defaultValue?: boolean
  onChange?: (v: boolean) => void
}

const Toggle: FC<IProps> = ({
  defaultValue = false,
  onChange = () => {}
}) => {
  const [on, setOn] = useState(defaultValue)
  return (
    <div
      className={`
        inline-block
        align-middle
        w-[32px]
        h-[20px]
        rounded-[10px]
        relative
        cursor-pointer
        ${on ? 'bg-brand-black' : 'bg-[#858493]'}
      `}
      onClick={() => {
        setOn(!on)
        onChange(!on)
      }}
    >
      <div className={`
        absolute
        ${on ? 'left-[12px]' : 'left-0'}
        w-[20px]
        h-[20px]
        rounded-[10px]
        border
        border-solid
        border-brand-black
        bg-white
        transition-[left]
      `}/>
    </div>
  )
}

export default Toggle
