import { useFavoriteHero } from '@/context/FavoriteHeroContext'

export default function Stacks() {
	const { favoriteCount } = useFavoriteHero()

	return (
		<div className="row mt-5">
			{/*total de personajes*/}
			<div className="col-3">
				<div className="card">
					<div className="card-header d-flex flex-row justify-content-between">
						<p className="mb-0">Total de personajes</p>
						<i className="bi bi-person"></i>
					</div>
					<div className="card-body">
						<p className="iosevka-bold">25</p>
						<div className="d-flex flex-wrap gap-3">
							<span className="badge">18 heroes</span>
							<span className="badge theme-danger">7 villanos</span>
						</div>
					</div>
				</div>
			</div>

			{/*favoritos*/}
			<div className="col-3">
				<div className="card">
					<div className="card-header d-flex flex-row justify-content-between">
						<p className="mb-0">favoritos</p>
						<i className="bi bi-heart-fill fg-danger"></i>
					</div>
					<div className="card-body">
						<p className="iosevka-bold fg-danger">{favoriteCount}</p>
						<span className="">18% of total heroes</span>
					</div>
				</div>
			</div>

			{/*fuerte*/}
			<div className="col-3">
				<div className="card">
					<div className="card-header d-flex flex-row justify-content-between">
						<p className="mb-0">fuerte</p>
						<i className="bi bi-lightning-charge"></i>
					</div>
					<div className="card-body">
						<p className="iosevka-bold text-capitalize mb-0">superman</p>
						<span className="">fuerza 10</span>
					</div>
				</div>
			</div>

			{/*inteligente*/}
			<div className="col-3">
				<div className="card">
					<div className="card-header d-flex flex-row justify-content-between">
						<p className="mb-0">inteligente</p>
						<i className="bi bi-box2"></i>
					</div>
					<div className="card-body">
						<p className="iosevka-bold text-capitalize mb-0">batman</p>
						<span className="">inteligencia 10</span>
					</div>
				</div>
			</div>
		</div>
	)
}
