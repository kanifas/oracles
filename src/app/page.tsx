import Link from 'next/link'
import { Hero, Divider, Button } from '@/shared/ui'
import {
  TypesSlider,
  Trusts,
  Experts,
  Types,
  OurWork
} from '@/widgets'


export default function MainPage() {
  return (
    <>
      <Divider />

      <Hero />

      <TypesSlider className="mt-5 md:mt-9" />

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

      <Experts className="md:grid-cols-[1fr_1fr_1fr]" />

      <Button href="/experts" className="max-w-80 mx-auto mt-6 hidden md:block">
        Смотреть всех
      </Button>

      <Types className="mt-13" />

      {/* Как мы работаем */}
      <OurWork className="mt-13" />
    </>
  );
}
