import type { HeroesResponse } from "@/interfaces/hero-response.interface";
import Hero from "./Hero";

type Props = {
  data: HeroesResponse,
  isLoading: boolean,
  error: any
}

export default function Heroes({ data, isLoading, error }: Props) {
  if(isLoading) {
    return <div>Loading...</div>;
  }

  if(error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div className="row mt-5 gap-5">

      {
        data?.heroes.map(hero => (
          <div key={hero.id} className="sm:col-4 md:col-6">
            <Hero hero={hero} />
          </div>
        ))
      }
    
    </div>
  );
}
