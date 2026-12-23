// From Uiverse.io by KINGFRESS - https://uiverse.io/KINGFRESS/purple-kangaroo-17
// MIT License, Copyright (c) KINGFRESS (KING'FRESS)

import * as React from 'react'

export interface BubbleButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
}

export function BubbleButton({
  children,
  className = '',
  type = 'button',
  ...props
}: BubbleButtonProps) {
  return (
    <button type={type} className={`bubble-btn ${className}`.trim()} {...props}>
      <span className="bubble-btn__circle" aria-hidden="true" />
      <span className="bubble-btn__circle" aria-hidden="true" />
      <span className="bubble-btn__circle" aria-hidden="true" />
      <span className="bubble-btn__circle" aria-hidden="true" />
      <span className="bubble-btn__circle" aria-hidden="true" />
      <span className="bubble-btn__text">{children}</span>
    </button>
  )
}
