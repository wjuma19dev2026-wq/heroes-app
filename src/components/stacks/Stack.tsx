export default function Stack() {
	return (
		<div className="card">
			<div className="card-header d-flex flex-row justify-content-between">
				<p className="mb-0">Total de personajes</p>
				<i className="bi bi-person"></i>
			</div>
			<div className="card-body">
				<p className="iosevka-bold">25</p>
				<div className="d-flex gap-3">
					<span className="badge">18 heroes</span>
					<span className="badge theme-danger">7 villanos</span>
				</div>
			</div>
		</div>
	)
}