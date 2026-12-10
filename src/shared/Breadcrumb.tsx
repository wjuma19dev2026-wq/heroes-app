import { useBreadcrumbs } from '@/hooks'
import { Link } from 'react-router'

export const Breadcrumb = () => {
	const crumbs = useBreadcrumbs()

	return (
		<nav aria-label="breadcrumb">
			<ol className="breadcrumb flex gap-4">
				{crumbs.map((crumb, i) => {
					const isLast = i === crumbs.length - 1
					return (
						<li key={crumb.path} className="breadcrumb-item">
							{!isLast && (
								<Link to={crumb.path} className="breadcrumb-link">
									{crumb.name}
								</Link>
							)}

							{isLast && <span>{crumb.name}</span>}

							{!isLast && (
								<span className="breadcrumb-divider d-flex align-items-center justify-content-center"></span>
							)}
						</li>
					)
				})}
			</ol>
		</nav>
	)
}
