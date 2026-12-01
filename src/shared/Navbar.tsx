import { NavLink } from "react-router"

export const Navbar = () => {
	return (
		<nav className="navbar md:navbar-expand bg-black theme-info">
			<div className="container">
				<a className="navbar-brand iosevka-bold" href="#">Heroes App</a>
				<dialog className="drawer drawer-end" id="navbarText" aria-labelledby="navbarTextLabel">
					<div className="drawer-body">
						<ul className="navbar-nav me-auto mb-2 md:mb-0">
							<li className="nav-item">
								<NavLink to="/" className="nav-link">heroes</NavLink>
							</li>
							<li className="nav-item">
								<NavLink to="/search" className="nav-link">buscar heroe</NavLink>
							</li>
						</ul>
						<span className="navbar-text">
							Sign in
						</span>
					</div>
				</dialog>
			</div>
		</nav>
	)
}