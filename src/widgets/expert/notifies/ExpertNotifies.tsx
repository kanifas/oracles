'use client'

import { FC } from 'react'
import { Button } from '@/shared/ui'

const ExpertNotifies: FC = () => {
  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Уведомление о сеансах
      </h2>

      <Button compact inline className="mr-4">На телефон</Button>
      <Button compact inline>На почту</Button>
    </div>
  )
}

export default ExpertNotifies
