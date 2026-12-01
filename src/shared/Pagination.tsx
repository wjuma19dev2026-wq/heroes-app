import { useMemo, useState } from "react"

type Props = {
	data: [],
	itemsPerPage: number
}

export default function PaginatedList({ data, itemsPerPage }: Props) {

	const [currentPage, setCurrentPage] = useState(1)

	// Calcular datos de la pagina actual
	const {
		items,
		totalPages
	} = useMemo(() => {

		const totalPages = Math.ceil(data.length / itemsPerPage)
		const start = (currentPage - 1) * itemsPerPage
		const items = data.slice(start, start + itemsPerPage)

		return { items, totalPages }
	}, [data, currentPage, itemsPerPage])
	
	// Resetear pagina
	const goToPage = (page: number) => {
		if (page >= 1 && page <= totalPages) {
			setCurrentPage(page);
		}
	};

	return (
		<>
			<div className="d-flex justify-content-center align-items-center min-h-100">
				<button disabled={currentPage === 1} onClick={() => goToPage(currentPage - 1)} className="btn-solid"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chevron-left" viewBox="0 0 16 16">
					<path fillRule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0" />
				</svg></button>

				{
					Array.from({ length: totalPages }, (_, i) => (

						<button key={i + 1} onClick={() => goToPage(i + 1)} className={`btn-solid theme-${currentPage === i + 1 ? 'info' : 'light'} mx-3`}>{i + 1}</button>
					))
				}
				<button disabled={currentPage === totalPages} className="btn-solid" onClick={() => goToPage(currentPage + 1)} >
					<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chevron-right" viewBox="0 0 16 16">
						<path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708" />
					</svg>
				</button>
			</div>
		</>
	)	
}