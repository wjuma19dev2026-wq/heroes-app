import type { Heroes } from "./hero.interface";

export interface HeroesResponse {
  total: number;
  pages: number;
  heroes: Heroes;
}