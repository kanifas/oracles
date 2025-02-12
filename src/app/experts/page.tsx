'use client'
import { ExpertsList } from '@/widgets'
import { Filters } from "@/shared/ui"
import { useCallback, useEffect, useState } from 'react'
import { DataService } from '@/shared/services'
import { useQuery } from '@tanstack/react-query'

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

const fetchSpecialities = async () => {
  try {
    const { data, status, statusText } = await DataService.getSpecialities()
    if (status === 200) {
      return data
    }
    throw new Error(`${status}: ${statusText}`)
  } catch (error) {
    return Promise.reject(error)
  }
}

const fetchCategories = async () => {
  try {
    const { data, status, statusText } = await DataService.getCategories()
    if (status === 200) {
      return data
    }
    throw new Error(`${status}: ${statusText}`)
  } catch (error) {
    return Promise.reject(error)
  }
}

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

  const { data: specialities } = useQuery({ queryKey: ['specialities'], queryFn: fetchSpecialities })
  const { data: categories } = useQuery({ queryKey: ['categories'], queryFn: fetchCategories })
  console.log(specialities);
  console.log(categories);  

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
              specialities={specialities || []}
              categories={categories || []}
              tags={tags}
              onChange={onFilterChange}
            />
          )}
        </div>

        <ExpertsList
          className="mt-4"
          compact
          tags={selectedTags.map(item => item.tag)}
        />
      </div>

      <div className="hidden md:block">
        <Filters
          tags={tags}
          specialities={specialities || []}
          categories={categories || []}
          onChange={onFilterChange}
        />
      </div>
    </div>
  );
}
