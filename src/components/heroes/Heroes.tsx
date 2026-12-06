import { useHeroes } from "@/hooks";
import Hero from "./Hero";

export default function Heroes() {
  const { data, isLoading, error } = useHeroes();
  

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
