import Image from "next/image";
import logo from './logo.svg'

const Hero = () => {
  return (
    <div className="
      mt-8
      bg-brand-black
      md:flex
      items-center
      justify-center
      rounded-[10px]
      hidden
    ">
      <div className="text-center py-[8%]">
        <Image
          src={logo}
          alt="Oracles"
          width={133}
          priority
          className="inline-block"
        />

        <h1 className="
          text-brand-white
          font-serif
          text-base
          leading-5
          mt-8
          max-w-96
          w-full
          mx-auto
          text-center
        ">
          Онлайн-консультации<br/>с экспертами в области эзотерики
        </h1>
      </div>
    </div>
  )
}

export default Hero
