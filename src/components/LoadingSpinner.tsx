export const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center p-8">
      <div
        className="animate-spin rounded-full h-12 w-12 border-5 border-solid border-b-secondary border-primary" />
      <span className="ml-3 text-gray-600">Загрузка...</span>
    </div>
  )
}
