'use client'

import clsx from 'clsx'
import { ChangeEvent, FC, KeyboardEvent, useEffect } from 'react'
import { useMask, format, unformat } from '@react-input/mask'

interface IProps {
  focus?: boolean,
  className?: string
  onChange: (value: string) => void
  onKeyDown?: (event: KeyboardEvent) => void
}

const options = {
  mask: '+7 (___) ___-__-__',
  replacement: {_: /\d/},
};

const PhoneInput:FC<IProps> = ({
  focus = false,
  className = '',
  onChange = () => {},
  onKeyDown = () => {},
}) => {
  const inputRef = useMask(options)
  const defaultValue = format('9', options);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = unformat(
      event.target.value,
      { mask: '+7 (___) ___-__-__', replacement: { _: /\d/ } }
    )
    onChange(value)
  }

  useEffect(() => {
    if (focus && inputRef.current) {
      inputRef.current.focus()
    }
  }, [focus, inputRef])

  return (
    <div className={clsx(`
      bg-white
      rounded-3xl
      border
      border-solid
      border-brand-black
      px-4
      pt-[12px]
      pb-[8px]
      flex
      items-center
      justify-center
    `,
      className
    )}>
      <input
        className="
          border-none
          outline-none
          p-0
          w-full
          text-base
          leading-[18px]
          font-serif
        "
        placeholder=''
        ref={inputRef}
        //value={value}
        defaultValue={defaultValue}
        onChange={handleInputChange}
        type="tel"
        onKeyDown={onKeyDown}
      />
    </div>
  )
}

export default PhoneInput
