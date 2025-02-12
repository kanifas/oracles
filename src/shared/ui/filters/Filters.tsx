"use client"
import { FC, useEffect, useState, memo, useCallback } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { ITag, ISpecialty, ICategory } from '@/shared/types'

interface IProps {
  tags: ITag[]
  specialities: ISpecialty[]
  categories: ICategory[]
  onChange?: (selected: ITag[]) => void
}

const Filters:FC<IProps> = ({
  tags = [],
  specialities = [],
  //categories = [],
  onChange = () => {}
}) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [selected, setSelected] = useState<ITag[]>([])
  const [selectedSpecialities, setSelectedSpecialities] = useState<ISpecialty[]>([])
  //const [selectedCategories, setSelectedCategories] = useState<ICategory[]>([])

  const createQueryString = useCallback((name: string, value: string) => {
    const params = new URLSearchParams(searchParams?.toString())
    params.set(name, value)
    return params.toString()
  }, [searchParams])

  useEffect(() => {
    if (!searchParams || tags.length === 0) {
      return
    }
    const urlStringTags = searchParams.get('tags')?.split('.')

    if (!urlStringTags || !urlStringTags[0]) {
      return
    }

    const urlObjectTags: ITag[] = []
    urlStringTags.forEach(tagString => {
      const foundTag = tags.find(item => item.tag === tagString)
      if (foundTag) {
        return urlObjectTags.push(foundTag)
      }
    })

    if (urlObjectTags.length > 0) {
      setSelected(urlObjectTags)
    }
  }, [searchParams, tags])

  useEffect(() => {
    onChange(selected)
  }, [selected, onChange])

  const onClickSpeciality = (speciality: ISpecialty) => {
    let newSelected:ISpecialty[] = []
    if (selectedSpecialities.some(item => item.id === speciality.id)) {
      newSelected = selectedSpecialities.filter(item => item.id !== speciality.id)
    } else {
      newSelected = [...selectedSpecialities, speciality]
    }
    const tagsSearchParam = newSelected.map(item => item.id).join('.')
    router.push(pathname + '?' + createQueryString('specialities', tagsSearchParam))

    setSelectedSpecialities(newSelected)
  }

  return (
    <>
      {specialities.length > 0 && (
        <>
          <h2 className="text-lg leading-[22px] mb-5">
            Специальности
          </h2>
          <div className="flex flex-wrap gap-x-2 gap-y-2">
            {specialities.map((speciality) => {
              console.log(speciality.name)
              const isSelected = selectedSpecialities.some(item => item.id === speciality.id)
              return <div
                key={speciality.id}
                className={`
                  pt-[6px] pb-[8px]
                  px-[14px]
                  cursor-pointer
                  text-nowrap
                  leading-none
                  rounded-2xl
                  text-[15px]
                  font-medium
                  ${isSelected ? 'bg-brand-green text-white' : 'bg-filter-off text-black'}
                `}
                onClick={() => onClickSpeciality(speciality)}
              >
                {speciality.name}
              </div>
            })}
          </div>
        </>
      )}

      <h2 className="text-lg leading-[22px] mb-5">
        Фильтры
      </h2>
      <div className="
        flex
        flex-wrap
        gap-x-2
        gap-y-2
      ">
        {tags.map((tag) => {
          const isSelected = selected.some(item => item.tag === tag.tag)
          return <div
            key={tag.tag}
            className={`
              pt-[6px] pb-[8px]
              px-[14px]
              cursor-pointer
              text-nowrap
              leading-none
              rounded-2xl
              text-[15px]
              font-medium
              ${isSelected ? 'bg-brand-green text-white' : 'bg-filter-off text-black'}
            `}
          >
            {tag.name}
          </div>
        })}
      </div>
    </>
  )
}

export default memo(Filters)
