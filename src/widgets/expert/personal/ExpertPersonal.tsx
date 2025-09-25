import { FC } from 'react';
import { Hello, Rating } from '@/shared/ui';
import { IExpert } from '@/shared/types';
import accountDefaultAvatar from '@/shared/assets/images/account_default_avatar.svg';
import Avatar, { FetchAvatar } from "@/shared/ui/avatar/Avatar";
import { ExpertService } from '@/shared/services';
import Link from 'next/link';

type IProps = Pick<IExpert, 'id' | 'name' | 'rating' | 'categories' | 'speciality' | 'brief' | 'description' | 'slogan'>

const ExpertPersonal:FC<IProps> = ({
  id,
  name = '',
  rating,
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
                  queryKey: ['expertAvatar', id]
                }
              }
            }
          />
          <div className="flex flex-col justify-between md:block">
            {!!rating && (
              <div className="mb-0 md:mb-4">
                <Rating value={rating} />
              </div>
            )}
            <div>
              <h3 className="text-lg leading-none">{name}</h3>
              <div className="text-sm leading-none text-[#858493]">{speciality.name}</div>
            </div>
            <Link
              href={`/experts/${id}`}
              className="md:hidden"
              style={{textDecoration: 'underline'}}
            >
              Моя страница
            </Link>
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

        <div className="my-5">
          <Hello expertId={id} title="Прослушать приветствие" />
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
