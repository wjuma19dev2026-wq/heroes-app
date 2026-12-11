import { getSummary } from '@/actions'
import { useFavoriteHero } from '@/context/FavoriteHeroContext'
import { useQuery } from '@tanstack/react-query'

export default function Stacks() {
  const { favoriteCount } = useFavoriteHero()

  const { data, isLoading, error } = useQuery({
    queryKey: ['heroes-summary'],
    queryFn: getSummary,
    staleTime: 60_000,
  })

  if (isLoading) {
    return <h3>Cargando summary</h3>
  }

  if (error) {
    return <div>Error: {error.message}</div>
  }

  return (
    data?.smartestHero && (
      <div className="row mt-5">
        {/*total de personajes*/}
        <div className="col-3">
          <div className="card">
            <div className="card-header d-flex flex-row justify-content-between">
              <p className="mb-0">Total de personajes</p>
              <i className="bi bi-person"></i>
            </div>
            <div className="card-body">
              <p className="iosevka-bold">{data.totalHeroes}</p>
              <div className="d-flex flex-wrap gap-3">
                <span className="badge">{data.heroCount} heroes</span>
                <span className="badge theme-danger">{data.villainCount} villanos</span>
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
              <span className="">
                {Math.ceil((favoriteCount / data.totalHeroes) * 100)}% of total heroes
              </span>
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
              <p className="iosevka-bold text-capitalize mb-0">{data.strongestHero.alias}</p>
              <span className="">fuerza {data.strongestHero.strength}</span>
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
              <p className="iosevka-bold text-capitalize mb-0">{data.smartestHero.alias}</p>
              <span className="">inteligencia {data.smartestHero.intelligence}</span>
            </div>
          </div>
        </div>
      </div>
    )
  )
}
