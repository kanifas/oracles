'use client'

import { FC, useState } from 'react'
import DatePicker, {
  registerLocale,
  /*, setDefaultLocale*/
} from "react-datepicker"
import { ru } from 'date-fns/locale/ru'
registerLocale('ru', ru)
import "react-datepicker/dist/react-datepicker.css"

// import { useQuery } from '@tanstack/react-query'

const ExpertSchedule: FC = () => {
  const [startDate, setStartDate] = useState<Date | null>(new Date())
  console.log(startDate?.toDateString())
  console.log(startDate?.toISOString())
  console.log(startDate?.toLocaleDateString())
  console.log(startDate?.toLocaleString())

  return (
    <div>
      <DatePicker
        locale="ru"
        selected={startDate}
        onChange={(date) => setStartDate(date)}
      />
    </div>
  )
}

export default ExpertSchedule
