import { Outlet } from "react-router"
import { Jumbotron, Navbar, Pagination } from "@/shared"

export const HeroLayout = () => {
	return (
		<>
			<header>
				<Navbar />
				<Jumbotron />
			</header>

			<main className="container">

				{/*<Heroes />*/}
				<Outlet />
				
			</main>

			<footer className="mt-5" style={{ height: '100px' }}>
				<Pagination data={Array.from({ length: 50 }).fill('hola')} itemsPerPage={10} />
			</footer>
		</>
	)
}