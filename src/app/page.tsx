import { Hero } from '@/shared/ui'
import { Divider } from '@/shared/ui'
import {
  TypesSlider,
  Trusts,
  Experts,
  Types,
  OurWork
} from '@/widgets'


export default function Main() {
  return (
    <>
      <Divider />

      <Hero />

      <TypesSlider className="mt-5 md:mt-9" />

      <Trusts className="mt-13" />

      <Experts className="mt-13" />

      <Types className="mt-13" />

      <OurWork className="mt-13" />
    </>
  );
}
