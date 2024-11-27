import {
  Experts,
} from '@/widgets'
import { Filters } from "@/shared/ui";
//import { useState } from "react";

export default function ExpertsPage() {
  //const [isFilterVisible, setIsFilterVisible] = useState(false)

  return (
    <div className="
      grid
      gap-4
      grid-cols-1
      md:grid-cols-[1fr_328px]
    ">
      <div>
        <div className="
          flex
          justify-between
          mb-4
        ">
          <h1 className="
            text-xl
            font-serif
          ">
            Каталог экспертов
          </h1>
          <span
            className="text-base text-gray-500 md:hidden"
            // onClick={() => {/*setIsFilterVisible(!isFilterVisible)*/}}
          >
            Фильтры
          </span>
        </div>

        {/* {isFilterVisible && (<Filters />)} */}
        <div className="md:hidden">
          <Filters />
        </div>

        <Experts className="mt-4" compact />
      </div>

      <div className="hidden md:block">
        <h2 className="text-lg leading-[22px] mb-5">
          Фильтры
        </h2>

        <Filters />

        <div className="bg-gray-300 h-52 mt-5 flex items-center justify-center rounded-[10px]">
          Advertising
        </div>
      </div>
    </div>
  );
}
