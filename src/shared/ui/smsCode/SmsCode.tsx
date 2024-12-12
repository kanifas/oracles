'use client'

import { FC, useEffect, useRef, useState } from 'react'

interface IProps {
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
  onComplete = () => {}
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [nums, setNums] = useState<string[]>([])

  useEffect(() => {
    const code = nums.join('')
    if (code.length === 6) {
      onComplete(code)
    }
  }, [nums, onComplete])

  return (
    <div ref={containerRef} className="flex justify-between">
      {Array(6).fill(1).map((item, index) => {
        return (
          <input
            key={index}
            className={inputClassName}
            maxLength={1}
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

                if (index + 1 < 6) {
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

export default SmsCode
