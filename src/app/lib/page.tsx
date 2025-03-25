import { Button } from "@/shared/ui";
import Link from "next/link";

export default function Page() {
  return (
    <>
      <h1 className="font-serif text-2xl mb-8 leading-none">
        Знания
      </h1>

      <div className="flex flex-wrap gap-5">
        <div className="flex flex-col">
          <h2 className="mb-4"><Button compact inline>Астрология</Button></h2>
          <Link className="underline hover:text-brand-violet" href="/lib/astro-business-support">
            Сопровождение бизнеса
          </Link>
        </div>

        <div className="flex flex-col">
          <h2 className="mb-4"><Button compact inline>Нумерология</Button></h2>
          <Link className="underline hover:text-brand-violet" href="/lib/angelic-numerology">
            Ангельская
          </Link>
        </div>

        <div className="flex flex-col w-[150px] min-w-[150px]">
          <h2 className="mb-4"><Button compact inline>Матрица судьбы</Button></h2>
          <Link className="underline hover:text-brand-violet" href="/lib/children-matrix-fate">
            Детская
          </Link>
          {/* <Link className="underline hover:text-brand-violet" href="/lib/tarot-for-war">
            Таро на войну
          </Link> */}
        </div>
      </div>
    </>
  );
}
