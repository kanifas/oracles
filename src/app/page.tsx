import Link from 'next/link'
import { Hero, Divider, Button } from '@/shared/ui'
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
      <Divider />

      <Hero />

      <ServicesSliderMobile className="mt-5 md:mt-9 md:hidden" />
      <ServicesSliderDesktop className="mt-5 md:mt-9 hidden md:block" />

      {/* Нам доверяют потому что */}
      <Trusts className="mt-13" />

      {/* Эксперты онлайн */}
      <div className="flex justify-between mb-4 mt-13">
        <h2 className="text-xl md:text-2xl font-serif">Эксперты онлайн</h2>
        <Link href="/experts" className="
          hover:underline
          text-sienna
          cursor-pointer
          md:hidden
        ">
          Смотреть всех
        </Link>
      </div>

      <ExpertsList className="md:grid-cols-[1fr_1fr_1fr]" />

      <Button href="/experts" className="max-w-80 mx-auto mt-6 hidden md:block">
        Смотреть всех
      </Button>

      {/* Направления */}
      <Services className="mt-13" />

      {/* Как мы работаем */}
      <OurWork className="mt-13" />
    </>
  );
}
