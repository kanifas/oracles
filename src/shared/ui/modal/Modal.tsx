'use client'

import { FC, ReactNode, KeyboardEvent, HTMLAttributes } from 'react'
import Image from 'next/image'
import closeSVG from '@/shared/assets/images/close-modal.svg'

interface IProps extends HTMLAttributes<HTMLDivElement> {
  open: boolean
  onClose: () => void
  children: ReactNode
  title?: string
}

const Modal:FC<IProps> = ({
  title = '',
  open,
  onClose = () => {},
  children,
}) => {
  function closeModal() {
    onClose();
  }

  if (!open) {
    return null
  }

  return (
    <div
      onClick={onClose}
      onKeyDown={(event: KeyboardEvent) => {
        if (event.code === 'Escape') {
          closeModal()
        }
      }}
      className="
        fixed
        left-0
        top-0
        w-screen
        h-screen
        bg-[#433952]
        bg-opacity-80
        z-50
      "
    >
      <div
        onClick={(event) => {
          if (event.type === 'click') {
            event.stopPropagation()
          }
        }}
        style={{transform: 'translate(-50%, -50%)'}}
        className="
          absolute
          rounded-[10px]
          overflow-hidden
          left-1/2 top-1/2
          bg-[#FCF9F7]
          w-[calc(100%-32px)]
          md:max-w-[328px]
        "
      >
        <h2 className="
          relative
          font-serif
          text-xl
          leading-none
          pl-4
          py-5
          pr-14
        ">
          {title}
          <div
            className="
              p-2
              absolute
              right-2
              top-1/2
              cursor-pointer
            "
            style={{transform: 'translateY(-50%)'}}
            onClick={closeModal}
          >
            <Image src={closeSVG} alt="close authorisation modal" />
          </div>
        </h2>
        {children}
      </div>
    </div>
  );
}

export default Modal
