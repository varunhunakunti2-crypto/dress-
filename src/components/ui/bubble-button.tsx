// From Uiverse.io by KINGFRESS - https://uiverse.io/KINGFRESS/purple-kangaroo-17
// MIT License, Copyright (c) KINGFRESS (KING'FRESS)

import * as React from 'react'

export interface BubbleButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  /** Base color for this button's expanding bubble animation. */
  bubbleColor?: string
}

export function BubbleButton({
  children,
  className = '',
  bubbleColor,
  style,
  type = 'button',
  ...props
}: BubbleButtonProps) {
  return (
    <button
      type={type}
      className={`bubble-btn ${className}`.trim()}
      style={
        bubbleColor
          ? ({ ...style, "--bubble-color": bubbleColor } as React.CSSProperties)
          : style
      }
      {...props}
    >
      <span className="bubble-btn__circle" aria-hidden="true" />
      <span className="bubble-btn__circle" aria-hidden="true" />
      <span className="bubble-btn__circle" aria-hidden="true" />
      <span className="bubble-btn__circle" aria-hidden="true" />
      <span className="bubble-btn__circle" aria-hidden="true" />
      <span className="bubble-btn__text">{children}</span>
    </button>
  )
}
