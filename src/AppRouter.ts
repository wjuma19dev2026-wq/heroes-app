import { createBrowserRouter } from "react-router";
import { HeroLayout } from "./hero/layouts/HeroLayout";

const router = createBrowserRouter([
	{
		path: '/',
		Component: HeroLayout
	}
])

export default router