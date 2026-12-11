import type { Hero } from '@/interfaces/hero.interface'
import {
  createContext,
  type PropsWithChildren,
  useState,
  useContext,
  useEffect,
  useMemo,
} from 'react'

// INTERFACE
interface FavoriteHeroContextValue {
  // State
  favorites: Hero[]
  favoriteCount: number

  // Methods
  isFavorite: (heroId: string) => boolean
  toggleFavorite: (hero: Hero) => void
  addFavorite?: (hero: Hero) => void
  removeFavorite?: (id: string) => void
  clearFavorites?: () => void
}

const STORAGE_KEY = import.meta.env.VITE_STORAGE_KEY ?? 'favorite-hero'

// CONTEXT
const FavoriteHeroContext = createContext<FavoriteHeroContextValue | undefined>(undefined)

// PROVIDER
export const FavoriteHeroProvider = ({ children }: PropsWithChildren) => {
  // State
  const [favorites, setFavorites] = useState<Hero[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as Hero[]) : []
    } catch {
      return []
    }
  })

  // EFFECT SAVE FAVORITES IN LOCALSTORAGE
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  // Methods
  const toggleFavorite = (hero: Hero) => {
    setFavorites((prev) =>
      prev.some((h) => h.id === hero.id) ? prev.filter((h) => h.id !== hero.id) : [...prev, hero]
    )
  }

  const isFavorite = (heroId: string) => favorites.some((h) => h.id === heroId)

  const value = useMemo(
    () => ({
      // State
      favorites,
      favoriteCount: favorites.length,

      // Methods
      toggleFavorite,
      isFavorite,
    }),
    [favorites]
  )

  return <FavoriteHeroContext value={value}>{children}</FavoriteHeroContext>
}

// HOOK
export function useFavoriteHero() {
  const ctx = useContext(FavoriteHeroContext)
  if (!ctx) throw new Error('useFavoriteHero debe usarse dentro de FavoriteHeroProvider')
  return ctx
}
