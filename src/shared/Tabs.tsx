import { useSearchParams } from "react-router"


export const Tabs = () => {

	const [searchParams, setSearchParams] = useSearchParams()

	const tabs: { id: string, label: string }[] = [
		{ id: 'all', label: 'all' },
		{ id: 'favorites', label: 'favorites' },
		{ id: 'heroes', label: 'heroes' },
		{ id: 'villains', label: 'villains' },
	]

	const tabParam: string = searchParams.get('tab') || 'all'
	const validTabs = new Set(tabs.map(t => t.id))
	const activeTab = validTabs.has(tabParam) ? tabParam : 'all'

	const setTab = (tabId: string) => {
		// setSearchParams reemplaza todo; usa null para limpiar params
		setSearchParams({ tab: tabId });
    
		// O si quieres PRESERVAR otros params (filtros, búsqueda):
		// searchParams.set('tab', tabId);
		// setSearchParams(searchParams);
	}

	return (
		<ul className="mt-5 nav nav-pills theme-info min-w-100" role="tablist">


			{
				tabs.map(tab => (
					<li key={tab.id}>
						<button onClick={() => setTab(tab.id)} className={`nav-link iosevka-italic ${activeTab === tab.id ? 'active' : ''}`}>{tab.label}</button>
					</li>
				))
			}

		</ul>
	)
}