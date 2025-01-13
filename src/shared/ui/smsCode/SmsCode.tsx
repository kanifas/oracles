'use client'

import {
  FC,
  useEffect,
  useRef,
  useState,
  memo/*, KeyboardEvent*/
} from 'react'

import clsx from 'clsx'

interface IProps {
  disabled: boolean
  onComplete: (result: string) => void
}

const inputClassName = `
  border
  border-solid
  border-brand-black
  rounded-[50px]
  bg-brand-white
  font-serif
  text-xl
  leading-none
  w-10 h-10
  text-center
`
const SmsCode:FC<IProps> = ({
  disabled = false,
  onComplete = () => {}
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [nums, setNums] = useState<string[]>([])
  const CODE_LENGTH = 6

  useEffect(() => {
    const code = nums.join('')
    if (code.length === CODE_LENGTH) {
      onComplete(code)
    }
  }, [nums, onComplete])

  useEffect(() => {
    const inputs = containerRef.current?.querySelectorAll('input')
    if (inputs) {
      inputs[0].focus()
    }
  }, [])

  return (
    <div ref={containerRef} className={clsx('flex justify-between', disabled && 'opacity-50')}>
      {Array(CODE_LENGTH).fill(1).map((item, index) => {
        return (
          <input
            disabled={disabled}
            key={index}
            className={inputClassName}
            maxLength={1}
            // onKeyDown={(event: KeyboardEvent) => {
            //   if (!/^\d$/.test(event.key) && event.code.startsWith('Digit')) {
            //     event.preventDefault()
            //   }
            // }}
            onChange={(event) => {
              const value = event.target.value.trim()
              if (value === '') {
                setNums(nums => {
                  delete nums[index]
                  return [...nums]
                })
              } else {
                setNums(nums => {
                  nums[index] = value
                  return [...nums]
                })

                if (index + 1 < CODE_LENGTH) {
                  const inputs = containerRef.current?.querySelectorAll('input')
                  if (inputs) {
                    inputs[index+1].focus()
                  }
                }
              }
            }}
          />
        )
      })}
    </div>
  )
}

export default memo(SmsCode)
