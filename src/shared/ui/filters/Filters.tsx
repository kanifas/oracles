"use client"
import { FC, useEffect, useState, memo, useCallback } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { ITag } from '@/shared/types'

interface IProps {
  tags: ITag[]
  onChange?: (selected: ITag[]) => void
}

const Filters:FC<IProps> = ({
  tags = [],
  onChange = () => {}
}) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [selected, setSelected] = useState<ITag[]>([])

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

  const clickHandler = (tag: ITag) => {
    let newSelected:ITag[] = []
    if (selected.some(item => item.tag === tag.tag)) {
      newSelected = selected.filter(item => item.tag !== tag.tag)
    } else {
      newSelected = [...selected, tag]
    }
    const tagsSearchParam = newSelected.map(item => item.tag).join('.')
    router.push(pathname + '?' + createQueryString('tags', tagsSearchParam))

    setSelected(newSelected)
  }

  return (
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
          onClick={() => clickHandler(tag)}
        >
          {tag.name}
        </div>
      })}
    </div>
  )
}

export default memo(Filters)
