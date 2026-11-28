export const Breadcrumb = () => {
	return (
		<nav aria-label="breadcrumb">
			<ol className="breadcrumb">
				<li className="breadcrumb-item">
					<a className="breadcrumb-link" href="#">Home</a>
				</li>
				<li className="breadcrumb-divider"></li>
				<li className="breadcrumb-item">
					<a className="breadcrumb-link" href="#">Library</a>
				</li>
				<li className="breadcrumb-divider"></li>
				<li className="breadcrumb-item" aria-current="page">
					<a className="breadcrumb-link active" href="#">Data</a>
				</li>
			</ol>
		</nav>
	)
}