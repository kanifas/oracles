'use client'

import clsx from 'clsx'
import {
  FC,
  ChangeEvent,
  useEffect,
  useRef,
  useState,
} from 'react'

interface IProps {
  focus?: boolean
  disabled?: boolean
  className?: string
  defaultValue?: string | null | undefined
  type?: string
  onChange?: (value: string) => void
}

const Input:FC<IProps> = ({
  focus,
  disabled,
  className = '',
  defaultValue = '',
  type = 'text',
  onChange = () => {}
}) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const [value, setValue] = useState(defaultValue || '') 

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value)
    onChange(event.target.value)
  }

  useEffect(() => {
    if (focus && inputRef.current) {
      inputRef.current.focus()
    }
  }, [focus])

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
        disabled={disabled}
        ref={inputRef}
        value={value}
        defaultValue={defaultValue || ''}
        onChange={handleInputChange}
        type={type}
      />
    </div>
  )
}

export default Input
