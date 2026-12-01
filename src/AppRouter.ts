import { createBrowserRouter } from "react-router";
import { HeroLayout } from "./hero/layouts/HeroLayout";

//  Pages
import { HeroesPage, HeroPage } from "./hero/pages";
import SearchPage from "./hero/pages/SearchPage";

const router = createBrowserRouter([
	{
		path: '/',
		Component: HeroLayout,
		children: [
			{
				index: true,
				Component: HeroesPage
			},
			{
				path: ':heroId',
				Component: HeroPage
			},
			{
				path: 'search',
				Component: SearchPage
			}
		]
	}
])

export default router