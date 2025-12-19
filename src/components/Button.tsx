import type { ReactElement } from 'react'
import classNames from 'classnames'

interface ButtonProps {
  type?: 'submit' | 'button' | 'reset'
  className?: string | null
  disabled?: boolean
  title?: string
  label?: string
  bordered?: boolean
  leftIcon?: ReactElement
  rightIcon?: ReactElement
  onClick: () => void
}

export const Button = (props: ButtonProps) => {
  const {
    type,
    className,
    disabled,
    label,
    title,
    bordered,
    leftIcon,
    rightIcon,
    onClick
  } = props

  return (
    <button
      title={title}
      type={type || 'button'}
      className={classNames(
        `flex items-center justify-center gap-3 p-3 rounded-xl transition-all duration-200 text-primary shadow-md hover:bg-secondary disabled:bg-gray-300 disabled:cursor-not-allowed hover:text-white hover:shadow-lg hover:scale-110 active:scale-95 hover:border-transparent select-none`,
        className,
        {
          'opacity-50': disabled,
          'pointer-events-none': disabled || className?.includes('active'),
          'bg-primary text-white': className?.includes('active'),
          'border border-gray-300 border-solid': bordered
        }
      )}
      onClick={onClick}
      disabled={disabled}
    >
      {leftIcon}
      {label}
      {rightIcon}
    </button>
  )
}
