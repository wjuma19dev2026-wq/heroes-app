import { Outlet } from "react-router"
import { Jumbotron, Navbar, Pagination } from "@/shared"
// import { useHeroes } from "@/hooks"

export const HeroLayout = () => {

	// const { data, isLoading, error } =  useHeroes({ category: 'all' })

  // if(isLoading) {
  //   return <div>Loading...</div>;
  // }

  // if(error) {
  //   return <div>Error: {error.message}</div>;
  // }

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
				<Pagination />
			</footer>
		</>
	)
}