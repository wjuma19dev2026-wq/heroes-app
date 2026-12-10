import { useFavoriteHero } from '@/context/FavoriteHeroContext'
import type { Hero } from '@/interfaces/hero.interface'

type Props = {
	hero: Hero
}

export default function Hero({ hero }: Props) {
	const { favorites, isFavorite, toggleFavorite } = useFavoriteHero()

	console.log(favorites)

	return (
		<div className="card">
			<div className="position-relative">
				<img src={hero.image} alt={`imagen de ${hero.alias}`} className=" img-thumbnail" />
				<div className="d-flex flex-column justify-content-between p-2 align-items-between position-absolute w-100 min-h-100  top-0 bg-transparent">
					<div className="p-5 d-flex justify-content-between">
						<span className="badge text-capitalize">{hero.status}</span>
						<span className="badge theme-primary text-uppercase">{hero.universe}</span>
					</div>
					<div className="p-5 mt-10 d-flex justify-content-end">
						<button className="btn" onClick={() => toggleFavorite(hero)}>
							<i className={`bi bi-${isFavorite(hero.id) ? 'heart-fill fg-danger' : 'heart'}`}></i>
						</button>
					</div>
					<div className="bg-accent p-3 d-grid grid-rows-2 md:grid-cols-2">
						<div>
							<h3 className="m-0 iosevka-bold">{hero.alias}</h3>
							<p className="m-0 iosevka-italic">{hero.name}</p>
							<span className="badge badge-secondary">{hero.team}</span>
						</div>
						<div className="flex-column d-none lg:d-flex justify-content-start align-items-end mx-5">
							<span className="badge theme-success badge-subtle">Hero</span>
						</div>
					</div>
				</div>
			</div>
			<div className="card-body">
				<p className="card-title mb-0">{hero.description}</p>
				<div id="habilidades" className="row mt-5 gap-3">
					<div className="col-6">
						<label>
							{' '}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="16"
								height="16"
								fill="currentColor"
								className="bi bi-lightning-charge"
								viewBox="0 0 16 16"
							>
								<path d="M11.251.068a.5.5 0 0 1 .227.58L9.677 6.5H13a.5.5 0 0 1 .364.843l-8 8.5a.5.5 0 0 1-.842-.49L6.323 9.5H3a.5.5 0 0 1-.364-.843l8-8.5a.5.5 0 0 1 .615-.09zM4.157 8.5H7a.5.5 0 0 1 .478.647L6.11 13.59l5.732-6.09H9a.5.5 0 0 1-.478-.647L9.89 2.41z" />
							</svg>{' '}
							fuerza
						</label>
						<div
							className="progress"
							role="progressbar"
							aria-label="Success example"
							aria-valuenow="25"
							aria-valuemin="0"
							aria-valuemax="100"
						>
							<div
								className="progress-bar bg-primary"
								style={{ width: `${hero.strength * 10}%` }}
							></div>
						</div>
					</div>
					<div className="col-6">
						<label>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="16"
								height="16"
								fill="currentColor"
								className="bi bi-cpu"
								viewBox="0 0 16 16"
							>
								<path d="M5 0a.5.5 0 0 1 .5.5V2h1V.5a.5.5 0 0 1 1 0V2h1V.5a.5.5 0 0 1 1 0V2h1V.5a.5.5 0 0 1 1 0V2A2.5 2.5 0 0 1 14 4.5h1.5a.5.5 0 0 1 0 1H14v1h1.5a.5.5 0 0 1 0 1H14v1h1.5a.5.5 0 0 1 0 1H14v1h1.5a.5.5 0 0 1 0 1H14a2.5 2.5 0 0 1-2.5 2.5v1.5a.5.5 0 0 1-1 0V14h-1v1.5a.5.5 0 0 1-1 0V14h-1v1.5a.5.5 0 0 1-1 0V14h-1v1.5a.5.5 0 0 1-1 0V14A2.5 2.5 0 0 1 2 11.5H.5a.5.5 0 0 1 0-1H2v-1H.5a.5.5 0 0 1 0-1H2v-1H.5a.5.5 0 0 1 0-1H2v-1H.5a.5.5 0 0 1 0-1H2A2.5 2.5 0 0 1 4.5 2V.5A.5.5 0 0 1 5 0m-.5 3A1.5 1.5 0 0 0 3 4.5v7A1.5 1.5 0 0 0 4.5 13h7a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 11.5 3zM5 6.5A1.5 1.5 0 0 1 6.5 5h3A1.5 1.5 0 0 1 11 6.5v3A1.5 1.5 0 0 1 9.5 11h-3A1.5 1.5 0 0 1 5 9.5zM6.5 6a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5z" />
							</svg>{' '}
							inteligencia
						</label>
						<div
							className="progress "
							role="progressbar"
							aria-label="Success example"
							aria-valuenow="25"
							aria-valuemin="0"
							aria-valuemax="100"
						>
							<div
								className="progress-bar bg-danger"
								style={{ width: `${hero.intelligence * 10}%` }}
							></div>
						</div>
					</div>{' '}
					<div className="col-6">
						<label>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="16"
								height="16"
								fill="currentColor"
								className="bi bi-box2"
								viewBox="0 0 16 16"
							>
								<path d="M2.95.4a1 1 0 0 1 .8-.4h8.5a1 1 0 0 1 .8.4l2.85 3.8a.5.5 0 0 1 .1.3V15a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4.5a.5.5 0 0 1 .1-.3zM7.5 1H3.75L1.5 4h6zm1 0v3h6l-2.25-3zM15 5H1v10h14z" />
							</svg>{' '}
							velocidad
						</label>
						<div
							className="progress "
							role="progressbar"
							aria-label="Success example"
							aria-valuenow="25"
							aria-valuemin="0"
							aria-valuemax="100"
						>
							<div
								className="progress-bar bg-warning"
								style={{ width: `${hero.speed * 10}%` }}
							></div>
						</div>
					</div>
					<div className="col-6">
						<label>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="16"
								height="16"
								fill="currentColor"
								className="bi bi-brilliance"
								viewBox="0 0 16 16"
							>
								<path d="M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16M1 8a7 7 0 0 0 7 7 3.5 3.5 0 1 0 0-7 3.5 3.5 0 1 1 0-7 7 7 0 0 0-7 7" />
							</svg>{' '}
							durabilidad
						</label>
						<div
							className="progress "
							role="progressbar"
							aria-label="Success example"
							aria-valuenow="25"
							aria-valuemin="0"
							aria-valuemax="100"
						>
							<div
								className="progress-bar bg-success"
								style={{ width: `${hero.durability * 10}%` }}
							></div>
						</div>
					</div>
				</div>
				<div id="poderes" className="mt-5">
					<p className="mb-1">poderes</p>
					<div className="d-flex gap-3 flex-wrap">
						{hero.powers.slice(0, 3).map((power) => (
							<span key={power} className="badge theme-accent">
								{power}
							</span>
						))}

						<span className="badge theme-light">{hero.powers.length - 3}+ poderes</span>
					</div>
				</div>
			</div>
			<div className="card-footer">
				<p className="mb-0">primera aparicion: {hero.firstAppearance}</p>
			</div>
		</div>
	)
}
