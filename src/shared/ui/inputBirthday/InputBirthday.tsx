'use client'

import clsx from 'clsx'
import { ChangeEvent, FC, memo,/*KeyboardEvent*/ } from 'react'
import { useMask, format, /*unformat*/ } from '@react-input/mask'
import { IClient } from '@/shared/types'

interface IProps {
  className?: string
  defaultValue?: string
  placeholder?: string
  onChange: (v: IClient['birthday']) => void
}

const options = {
  mask: '__.__.____',
  replacement: {_: /\d/},
};

const Birthday:FC<IProps> = ({
  className = '',
  placeholder = '',
  defaultValue: defaultValueProp = '',
  onChange = () => {},
}) => {
  const inputRef = useMask(options)
  const defaultValue = format(defaultValueProp, options);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    // const value = unformat(
    //   event.target.value,
    //   {mask: '__.__.____', replacement: {_: /\d/}}
    // )
    onChange(event.target.value || null)
  }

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
        ref={inputRef}
        placeholder={placeholder}
        defaultValue={defaultValue || ''}
        onChange={handleInputChange}
      />
    </div>
  )
}

export default memo(Birthday)
