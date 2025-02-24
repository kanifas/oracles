import Image from "next/image";
import logoIcon from './logo-icon.svg'
import Link from "next/link";

const Hero = () => {
  return (
    <div
      id="landing-hero"
      className="
        bg-[#E1E0EA]
        md:flex
        items-center
        justify-center
        rounded-[10px]
        _hidden
    "
    >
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

        <Link href="/experts" className="
          text-[15px]
          inline-block
          px-7
          pt-[11px]
          pb-[13px]
          border
          border-solid
          border-[#FCF9F7]
          text-[#FCF9F7]
          rounded-[25px]
          bg-[#6D5390CC]
          mt-[27px]
          font-semibold
        ">
          Подобрать эксперта
        </Link>
      </div>
    </div>
  )
}

export default Hero
