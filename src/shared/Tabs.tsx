import { Heroes } from '@/components'
import { useFavoriteHero } from '@/context/FavoriteHeroContext'
import { useHeroes } from '@/hooks'
import { useSearchParams } from 'react-router'

export const Tabs = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const { favoriteCount, favorites } = useFavoriteHero()

  const tabs: { id: string; label: string }[] = [
    { id: 'all', label: 'all' },
    { id: 'favorites', label: `favorites (${favoriteCount})` },
    { id: 'hero', label: 'heroes' },
    { id: 'villain', label: 'villains' },
  ]

  const tabParam: string = searchParams.get('tab') || 'all'
  const validTabs = new Set(tabs.map((t) => t.id))
  const activeTab = validTabs.has(tabParam) ? tabParam : 'all'

  const setTab = (tabId: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      next.set('tab', tabId)
      next.set('page', '1')
      return next
    })
  }

  const pageParam = Number(searchParams.get('page') || '1')

  const currentPage = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1 // Volver el numero de pagina a 1 cuando se cambia el tab

  const { data, isLoading, error } = useHeroes({
    category: activeTab,
    offset: (currentPage - 1) * 3,
    limit: 3,
  })

  if (activeTab === 'favorites') {
    data?.heroes ? (data.heroes = favorites) : []
  }

  return (
    <>
      <ul className="mt-5 nav nav-pills theme-info min-w-100" role="tablist">
        {tabs.map((tab) => (
          <li key={tab.id}>
            <button
              onClick={() => setTab(tab.id)}
              className={`nav-link iosevka-italic ${activeTab === tab.id ? 'active' : ''}`}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
      <div className="tab-content" id="categoryTab">
        <div
          className="tab-pane show active"
          id={`${activeTab}-tab`}
          role="tabpanel"
          aria-labelledby={`${activeTab}-tab`}
        >
          <Heroes data={data} error={error} isLoading={isLoading} />
        </div>
      </div>
    </>
  )
}
