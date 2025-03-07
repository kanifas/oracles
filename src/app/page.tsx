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
      <Button className="md:max-w-80 mx-auto mt-[25px] md:mt-10 md:mb-10" href="/profile">
        Получить консультацию
      </Button>

      <div className="pb-px hidden md:block">
        <div
          className="hidden md:block absolute left-0 right-0 h-px w-full"
          style={{background: "url(\"data:image/svg+xml,%3Csvg width='2723' height='1' viewBox='0 0 2723 1' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cline y1='0.5' x2='2723' y2='0.5' stroke='%236D974C' stroke-dasharray='20 20'/%3E%3C/svg%3E%0A\") repeat-x"}}
        />
      </div>

      <div className="mt-[60px] md:mt-5">
        <Trusts />
      </div>

      {/* Эксперты онлайн */}
      <div className="flex md:block justify-between items-center mb-[25px] mt-[60px] md:mt-[70px]">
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
      <ExpertsList
        className="hidden md:flex"
        direction="row"
        expertButtonText='Получить консультацию сейчас'
        cardType='vertical'
      />
      
      <Button href="/experts" className="max-w-80 mx-auto mt-10 hidden md:block">
        Увидеть всех экспертов
      </Button>

      <div className="pb-px mt-5 hidden md:block">
        <div
          className="hidden md:block absolute left-0 right-0 h-px w-full"
          style={{background: "url(\"data:image/svg+xml,%3Csvg width='2723' height='1' viewBox='0 0 2723 1' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cline y1='0.5' x2='2723' y2='0.5' stroke='%236D974C' stroke-dasharray='20 20'/%3E%3C/svg%3E%0A\") repeat-x"}}
        />
      </div>

      {/* Направления */}
      <Services className="md:mt-10 mt-[60px]" />

      {/* Как мы работаем */}
      <OurWork className="md:mt-[80px] mt-[60px]" />
    </>
  );
}
