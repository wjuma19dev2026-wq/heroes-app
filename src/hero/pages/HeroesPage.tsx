import { Heroes, Stacks } from "@/components";
import { Breadcrumb, Tabs } from "@/shared";

export default function HeroesPage() {
	return (
		<>
			<Breadcrumb />

			<Stacks />
				

			{/*Tab here*/}
			<Tabs />

			<Heroes />

		</>
	)
}