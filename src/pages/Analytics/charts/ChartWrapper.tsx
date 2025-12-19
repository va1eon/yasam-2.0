import type { ReactElement, ReactNode } from 'react'
import classNames from 'classnames'

interface ChartWrapperProps {
  children: ReactElement | ReactNode
  title?: string
  subtitle?: string
  className?: string
}

export const ChartWrapper = ({ children, title, subtitle, className }: ChartWrapperProps) => {

  return (
    <div className="bg-white border border-gray-300 rounded-lg p-6">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      <p className="text-sm text-gray-600 mb-4">{subtitle}</p>
      <div className={classNames('h-75 p-6', className)}>
        {children}
      </div>
    </div>
  )
}
