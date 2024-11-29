'use client'
import { Experts } from '@/widgets'
import { Filters } from "@/shared/ui";
import { useCallback, useEffect, useState } from 'react';

import { ITag } from '@/shared/types'

const tagsData = [
  {
    tag: 'taro',
    name: 'Таро'
  },
  {
    tag: 'astrology',
    name: 'Астрология'
  },
  {
    tag: 'runes',
    name: 'Руны'
  },
  {
    tag: 'numerology',
    name: 'Нумерология'
  },
  {
    tag: 'matrix',
    name: 'Матрица судьбы'
  },
  {
    tag: 'psychosomatics',
    name: 'Психосоматика'
  },
  {
    tag: 'natal',
    name: 'Натальная карта'
  },
  {
    tag: 'blocks',
    name: 'Диагностика и снятие блоков'
  },
]

export default function ExpertsPage() {
  const [isFilterVisible, setIsFilterVisible] = useState(false)
  const [tags, setTags] = useState<ITag[]>([])
  const [selectedTags, setSelectedTags] = useState<ITag[]>([])

  useEffect(() => {
    setTags(tagsData)
  }, [])


  const onFilterChange = useCallback((selected: ITag[]) => {
    setSelectedTags(selected)
  }, [])

  return (
    <div className="
      grid
      gap-4
      grid-cols-1
      md:grid-cols-[1fr_328px]
    ">
      <div>
        <div className="
          flex
          justify-between
          mb-4
        ">
          <h1 className="
            text-xl
            font-serif
          ">
            Каталог экспертов
          </h1>
          <span
            className="text-base text-gray-500 md:hidden"
            onClick={() => setIsFilterVisible(!isFilterVisible)}
          >
            Фильтры
          </span>
        </div>

        <div className="md:hidden">
          {isFilterVisible && (
            <Filters
              tags={tags}
              onChange={onFilterChange}
            />
          )}
        </div>

        <Experts
          className="mt-4"
          compact
          tags={selectedTags.map(item => item.tag)}
        />
      </div>

      <div className="hidden md:block">
        <h2 className="text-lg leading-[22px] mb-5">
          Фильтры
        </h2>
        <Filters
          tags={tags}
          onChange={onFilterChange}
        />
      </div>
    </div>
  );
}
