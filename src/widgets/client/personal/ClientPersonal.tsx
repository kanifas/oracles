'use client'

import { FC, useState, ChangeEvent, useRef, memo, useEffect } from 'react'
import Image from 'next/image'
import {
  Button,
  Input,
  Gender,
  Toggle,
  InputBirthday,
} from '@/shared/ui'
import accountDefaultAvatar from '@/shared/assets/images/account_default_avatar.svg'
import { IClient } from '@/shared/types'

interface IProps extends Pick<IClient, 'name' | 'birthday' | 'sex' | 'commentAnonymously'> {
  avatar?: File
  onAvatarChange?: (f: File) => void
  onNameChange: (v: IClient['name']) => void
  onBirthdayChange: (v: IClient['birthday']) => void
  onSexChange: (v: IClient['sex']) => void
  onAnonChange: (v: IClient['commentAnonymously']) => void
}

const ClientPersonal:FC<IProps> = ({
  name = null,
  birthday = null,
  sex = null,
  avatar = accountDefaultAvatar.src,
  commentAnonymously,
  onAvatarChange = () => {},
  onNameChange = () => {},
  onBirthdayChange = () => {},
  onSexChange = () => {},
  onAnonChange = () => {},
}) => {
  const [image, setImage] = useState<string | ArrayBuffer | null>(null)
  const inputFileRef = useRef<HTMLInputElement | null>(null)
  
  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const reader = new FileReader()
      reader.onload = function (e) {
        if (e.target) {
          setImage(e.target.result)
          if (event.target.files && event.target.files[0]) {
            onAvatarChange(event.target.files[0])
          }
        }
      }
      reader.readAsDataURL(event.target.files[0])      
    }
  }

  useEffect(() => {
    if (avatar) {

    }
  }, [avatar])
  
  return (
    <div>
      <h2 className="
        text-xl
        leading-none
        font-serif
        mb-4
      ">
        Персональные данные
      </h2>

      <div className="bg-peach rounded-[10px] p-4">
        <div className="flex gap-4">
          <Image
            src={image || avatar}
            alt="avatar"
            width={120}
            height={120}
            className="rounded-[10px] w-[120px] h-[120px]"
            // Add these props for better handling of external images if needed
            unoptimized={true}
            onError={(e) => {
              e.currentTarget.src = accountDefaultAvatar.src
            }}
          />

          <div className="flex flex-col justify-between">
            <h2 className="text-sm leading-none font-normal font-serif mb-2">Фотография профиля</h2>
            <span className="text-xs leading-[14px] text-[#858493] mb-3">Вы можете загрузить фото в форматах PNG, JPG или HEIC весом не более 50 Мб.</span>
            <Button
              compact
              onClick={() => inputFileRef?.current?.click()}
              style={{ background: '#B59F7F', color: '#1E1D2B'}}
            >
              Загрузить фото
            </Button>
            <input
              style={{display: 'none'}}
              ref={inputFileRef}
              type="file"
              onChange={handleFileChange}
            />
          </div>
        </div>

        <div className="mt-5 mb-[10px]">
          <span className="font-normal">Как вас зовут</span>
          <Input
            className="mt-[6px]"
            defaultValue={name || ''}
            onChange={onNameChange}
          />
        </div>

        <div className="mb-5 flex gap-[10px] items-center">
          <Toggle onChange={onAnonChange} defaultValue={commentAnonymously} />
          <div className="text-sm leading-none">Сохранять анонимность в отзывах</div>
        </div>

        <div className="flex">
          <div className="max-w-[120px]">
            <div className="font-normal mb-[6px]">Дата рождения</div>
            <InputBirthday
              placeholder='__.__.____'
              defaultValue={birthday || ''}
              onChange={onBirthdayChange}
            />
          </div>
          <div className="ml-auto">
            <Gender value={sex} onChange={onSexChange} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default memo(ClientPersonal)
