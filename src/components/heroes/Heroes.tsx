import { useHeroes } from "@/hooks";
import Hero from "./Hero";

export default function Heroes() {

	const {} = useHeroes()


	return (
		<div className="row mt-5">
			<div className="sm:col-4 md:col-6"	>
				
				<Hero />
			</div>
		</div>
	)
}