import Link from 'next/link'
import { Hero, Button } from '@/shared/ui'
import {
  ServicesSliderMobile,
  ServicesSliderDesktop,
  Trusts,
  ExpertsList,
  Services,
  OurWork
} from '@/widgets'

export default async function RootPage() { 
  return (
    <>
      <Hero />

      <ServicesSliderMobile className="mt-14 md:mt-[30px] md:hidden" />
      <ServicesSliderDesktop className="mt-5 md:mt-[30px] hidden md:block" />
      <Button className="md:max-w-80 mx-auto mt-[25px] md:mt-10" href="/profile">
        Получить консультацию
      </Button>

      <Trusts className="mt-[60px] md:mt-[105px]" />

      {/* Эксперты онлайн */}
      <div className="flex md:block justify-between items-center mb-[25px] mt-[60px] md:mt-[105px]">
        <h2 className="text-xl md:text-[28px] font-serif text-center">Эксперты онлайн</h2>
        <Link href="/experts" className="
          hover:underline
          text-brand-green
          cursor-pointer
          md:hidden
        ">
          Смотреть всех
        </Link>
      </div>
      <ExpertsList className="md:grid-cols-[1fr_1fr_1fr]" />
      <Button href="/experts" className="max-w-80 mx-auto mt-10 hidden md:block">
        Увидеть всех экспертов
      </Button>

      {/* Направления */}
      <Services className="md:mt-[105px] mt-[60px]" />

      {/* Как мы работаем */}
      <OurWork className="md:mt-[105px] mt-[60px]" />
    </>
  );
}
