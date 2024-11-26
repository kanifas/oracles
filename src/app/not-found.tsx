import Image from 'next/image'
import { Button } from '@/shared/ui'
import img from '@/shared/assets/images/not-found.svg'

const NotFound = () => {
  return (
    <div className="
      flex
      flex-col
      items-center
      justify-center
    ">
      <div className="
        flex
        flex-col
        max-w-96
        items-center
        gap-16
      ">
        <h1 className="text-center font-serif text-lg leading-[22px]">
          Похоже такой страницы не существует...
        </h1>

        <Image src={img} alt="alt" width={233} height={200} />

        <h2 className="text-center font-serif text-lg leading-[22px]">
          Вернитесь на главную страницу, чтобы отыскать истинно важное!
        </h2>

        <Button href="/" secondary className="px-6">
          Перейти на главную страницу
        </Button>
      </div>
    </div>
  )
}

export default NotFound
