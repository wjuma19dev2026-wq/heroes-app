import { Heroes, Stacks } from "@/components"
import { Breadcrumb, Jumbotron, Navbar } from "@/shared"

export const HeroLayout = () => {
	return (
		<>
			<header>
				<Navbar />
				<Jumbotron />
			</header>

			<main className="container">

				<Breadcrumb />

				<Stacks />
				
				<Heroes />
				
			</main>
		</>
	)
}