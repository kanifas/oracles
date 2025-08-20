'use client'

import { FC, ReactNode, KeyboardEvent, HTMLAttributes, CSSProperties, useEffect } from 'react';
import Icon from '../icon/Icon';

interface IProps extends HTMLAttributes<HTMLDivElement> {
  open: boolean
  onClose: () => void
  children: ReactNode
  title?: string
  titleBackground?: string
  contentBackground?: string
}

const Modal:FC<IProps> = ({
  title = '',
  open,
  onClose = () => {},
  children,
  titleBackground,
  contentBackground,
}) => {
  function closeModal() {
    document.body.style.overflow = 'auto';
    onClose();
  }

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'auto';
  }, [open])

  useEffect(() => {
    return () => {document.body.style.overflow = 'auto'}
  }, [])

  if (!open) {
    return null
  }

  const titleStyle: CSSProperties = {};
  const contentStyle: CSSProperties = {
    transform: 'translate(-50%, -50%)'
  };

  if (titleBackground) {
    titleStyle.background = titleBackground
  }
  if (contentBackground) {
    contentStyle.background = contentBackground;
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
        style={contentStyle}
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
          px-4
          py-5
          flex
          justify-between
          items-center
          gap-1
        "
        style={titleStyle}
        >
          <div>{title}</div>
          <Icon type='cross' color='black' className='cursor-pointer' onClick={closeModal} />
        </h2>
        {children}
      </div>
    </div>
  );
}

export default Modal
