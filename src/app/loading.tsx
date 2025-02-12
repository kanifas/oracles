import Image from 'next/image'
import img from '@/shared/assets/images/loading.svg'

const NotFound = () => {
  return (
    <div className="
      flex
      flex-col
      items-center
      justify-center
    ">
        <Image
          className="animate-spin-loading"
          src={img}
          alt="alt"
          width={120}
          height={120}
        />

        <h1 className="text-center font-serif text-lg leading-[22px] mt-8">
          {`Прислушиваемся
          к вселенной...`}
        </h1>
    </div>
  )
}

export default NotFound
