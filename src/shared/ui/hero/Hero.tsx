import Image from "next/image";
import logoIcon from './logo-icon.svg'

const Hero = () => {
  return (
    <div className="
      bg-[#E1E0EA]
      md:flex
      items-center
      justify-center
      rounded-[10px]
      hidden
    ">
      <div className="text-center pt-[43px] pb-[36px]">
        <Image
          src={logoIcon}
          alt="logotip"
          width={169}
          height={190}
          priority
          className="inline-block mb-[10px]"
        />

        <h1 className="
          text-[#1E1D2B]
          font-serif
          text-base
          leading-5
          mt-5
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
