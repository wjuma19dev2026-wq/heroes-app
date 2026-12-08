import { useLocation } from "react-router"

const routeNames = {
	"": '',
	heroes: "heroes",
	search: 'search'
}

export const useBreadcrumbs = () => {

	const { pathname } = useLocation()
	
	return pathname.split('/').filter(Boolean).reduce((crumbs, segment, i, arr) => {
		const path = '/' + arr.slice(0, i + 1).join('/')
		return [
			...crumbs,
			{
				name: routeNames[segment] ?? decodeURIComponent(segment),
				path
			},
		]
	}, [{ name: 'inicio', path: '/' }])
	
}