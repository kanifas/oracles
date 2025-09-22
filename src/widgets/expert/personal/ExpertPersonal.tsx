import { FC } from 'react';
import Image from 'next/image';
import { Rating } from '@/shared/ui';
import { IExpert } from '@/shared/types';
import accountDefaultAvatar from '@/shared/assets/images/account_default_avatar.svg';
import Avatar, { FetchAvatar } from "@/shared/ui/avatar/Avatar";
import { ExpertService } from '@/shared/services';

interface IProps extends Pick<IExpert, 'name' | 'categories' | 'speciality' | 'brief' | 'description' | 'slogan'> {
  avatar: string | undefined,
}

const ExpertPersonal:FC<IProps> = ({
  name = '',
  avatar = '',
  brief = '',
  description = '',
  slogan = '',
  categories = [],
  speciality,
}) => {
  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Информация о профиле
      </h2>

      <div className="bg-peach rounded-[10px] p-4">
        <div className="flex gap-4 mb-[26px]">
          <Avatar
            className="rounded-[10px] w-[120px] h-[120px] flex"
            imageSetting={{alt: 'avatar', defaultImg: accountDefaultAvatar.src}}
            fetchSetting={
              {
                fetch: ExpertService.getAvatar as FetchAvatar,
                queryParams: {
                  queryKey: ['expertAvatar']
                }
              }
            }
          />
          {/* <Image
            src={avatar || accountDefaultAvatar}
            alt=""
            width={120}
            height={120}
            className="rounded-[10px] w-[120px] h-[120px]"
          /> */}

          <div>
            <Rating value={4.5} className="" />
            <h3 className="text-lg leading-none mt-4">{name}</h3>
            <div className="text-sm leading-none text-[#858493]">{speciality.name}</div>
          </div>
        </div>

        <h4 className="text-[#1E1D2B] mt-5 mb-2 font-serif">Описание краткое</h4>
        <div className="text-[15px] text-[#858493] leading-[19px]">
          {brief}
        </div>

        <h4 className="text-[#1E1D2B] mt-5 mb-2 font-serif">Описание полное</h4>
        <div className="text-[15px] text-[#858493] leading-[19px]">
          {description}
        </div>

        <h4 className="text-[#1E1D2B] mt-5 mb-2 font-serif">Девиз</h4>
        <div className="text-[15px] text-[#858493] leading-[19px]">
          {slogan}
        </div>

        <h4 className="text-[#1E1D2B] mt-5 mb-2 font-serif">Работа со сферами жизни</h4>
        <div className="text-[15px] text-[#858493] leading-[19px]">
          {categories.map(({ name }) => name + ', ')}
        </div>

        <div className="w-full h-px bg-[#858493] my-5" />

        <div className="text-[#1E1D2B] text-sm leading-[19px]">
          Для внесения изменений в регистрационные данные и экспертную информацию напишите нам на почту: info@oracles.ru
        </div>
      </div>
    </div>
  )
}

export default ExpertPersonal
