"use client"

import { FC, useEffect, useState } from "react"

const data = [
  {
    id: 'taro',
    name: 'Таро'
  },
  {
    id: 'astro',
    name: 'Астрология'
  },
  {
    id: 'rune',
    name: 'Руны'
  },
  {
    id: 'num',
    name: 'Нумерология'
  },
  {
    id: 'matrix',
    name: 'Матрица судьбы'
  },
]

interface IProps {
  onSelect?: (selected: string[]) => void
}

const Filters:FC<IProps> = ({
  onSelect = () => {}
}) => {
  const [selected, setSelected] = useState<Record<string, boolean>>({})

  const clickHandler = (id: string) => {
    if (!selected[id]) {
      setSelected({
        ...selected,
        [id]: true
      })
    } else {
      const clone = {...selected}
      delete clone[id]
      setSelected(clone)
    }
  }

  useEffect(() => {
    onSelect(Object.keys(selected))
  }, [selected, onSelect])

  return (
    <div className="
      flex
      flex-wrap
      gap-x-2
      gap-y-2
    ">
      {data.map(({ id, name }) => {
        const active = selected[id];

        return <div
          key={id}
          className={`
            pt-[6px] pb-[8px]
            px-[14px]
            cursor-pointer
            text-nowrap
            leading-none
            rounded-2xl
            text-[15px]
            font-medium
            ${active ? 'bg-sienna text-white' : 'bg-filter-off text-black'}
          `}
          onClick={() => clickHandler(id)}
        >{name}</div>
      })}
    </div>
  )
}

export default Filters
