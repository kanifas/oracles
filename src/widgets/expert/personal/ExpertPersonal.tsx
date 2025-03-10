import { FC } from 'react'
import Image from 'next/image'
import { Button, Input } from '@/shared/ui'
import accountDefaultAvatar from '@/shared/assets/images/account_default_avatar.svg'
import sexm from '@/shared/assets/images/sexm.svg'
import sexf from '@/shared/assets/images/sexf.svg'
import { IExpert } from '@/shared/types'

interface IProps extends Pick<IExpert, 'name' | 'avatar' | 'photo' | 'birthday' | 'sex' | 'categories' | 'specialty' | 'brief' | 'description' | 'slogan' | 'voice' | 'rating'> {
  onAvatarChange?: (f: File) => void
}

const ExpertPersonal:FC<IProps> = ({
  name = '',
  avatar = accountDefaultAvatar.src,
  photo = accountDefaultAvatar,
  birthday = '',
  /*
  sex,
  categories,
  specialty,
  brief,
  description,
  slogan,
  voice,
  rating,
  */
}) => {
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
            src={avatar}
            alt=""
            width={120}
            height={120}
            className="rounded-[10px] w-[120px] h-[120px]"
          />

          <div className="flex flex-col justify-between">
            <h2 className="text-sm leading-none font-normal font-serif mb-2">Фотография профиля</h2>
            <span className="text-xs leading-[14px] text-[#858493] mb-3">Вы можете загрузить фото в форматах PNG, JPG или HEIC весом не более 50 Мб.</span>
            <Button compact style={{ background: '#B59F7F', color: '#1E1D2B'}}>Загрузить фото</Button>
          </div>
        </div>

        <div className="mt-5 mb-5">
          <span className="font-normal">Как вас зовут</span>
          <Input
            className="mt-[6px]"
            defaultValue={name}
            onChange={() => {}}
          />
        </div>

        <div className="flex">
          <div className="max-w-[120px]">
            <span className="font-normal">Дата рождения</span>
            <Input
              className="mt-[6px]"
              defaultValue={birthday}
              onChange={() => {}}
            />
          </div>
          <div className="ml-auto">
            <div className="font-normal text-center">Пол</div>
            <div className="flex gap-4 mt-[6px]">
              <Image
                src={sexm}
                alt=""
                width={40}
                height={40}
                className="inline-block"
              />
              <Image
                src={sexf}
                alt=""
                width={40}
                height={40}
                className="inline-block"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExpertPersonal
