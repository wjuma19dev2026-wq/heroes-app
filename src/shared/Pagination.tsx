import { useHeroes } from '@/hooks'
import { useSearchParams } from 'react-router'

export default function PaginatedList() {
  const [searchParams, setSearchParams] = useSearchParams()
  const pageParam = Number(searchParams.get('page') || '1')
  const currentPage = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1

  const activeTab = searchParams.get('tab') || 'all'

  const { data, isLoading, error } = useHeroes({
    category: activeTab,
    offset: (currentPage - 1) * 3,
    limit: 3,
  })

  if (error) {
    return <div>Error: {error.message}</div>
  }

  const goToPage = (page: number) => {
    if (!data || page < 1 || page > data.pages) {
      return
    }
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      next.set('page', page.toString())
      return next
    })
  }

  const totalPages = data?.pages ?? 0

  return (
    <>
      {activeTab !== 'favorites' && (
        <div className="d-flex justify-content-center align-items-center min-h-100">
          <button
            disabled={currentPage === 1 || isLoading}
            onClick={() => goToPage(currentPage - 1)}
            className="btn-solid"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              className="bi bi-chevron-left"
              viewBox="0 0 16 16"
            >
              <path
                fillRule="evenodd"
                d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0"
              />
            </svg>
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              disabled={isLoading}
              onClick={() => goToPage(i + 1)}
              className={`btn-solid theme-${currentPage === i + 1 ? 'info' : 'light'} mx-3`}
            >
              {i + 1}
            </button>
          ))}
          <button
            disabled={currentPage === totalPages || isLoading || totalPages === 0}
            className="btn-solid"
            onClick={() => goToPage(currentPage + 1)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              className="bi bi-chevron-right"
              viewBox="0 0 16 16"
            >
              <path
                fillRule="evenodd"
                d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"
              />
            </svg>
          </button>
        </div>
      )}
    </>
  )
}
