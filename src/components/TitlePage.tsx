import classNames from 'classnames'

interface TitlePageProps {
  title: string,
  className?: string
}

export const TitlePage = ({ title, className }: TitlePageProps) => {
  return (
    <h1
      className={classNames('text-3xl font-semibold text-primary mb-5', className)}
    >
      {title}
    </h1>
  )
}
