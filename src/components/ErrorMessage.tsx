interface ErrorMessageProps {
  message: string
  details?: string
}

export const ErrorMessage = ({ message, details }: ErrorMessageProps) => {
  return (
    <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-6px">
      <p className="font-bold">❌ {message}</p>
      {details && <p className="text-sm mt-2">{details}</p>}
    </div>
  )
}
