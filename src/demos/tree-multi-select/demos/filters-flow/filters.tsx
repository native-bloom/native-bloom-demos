/**
 * State and data shared by the two screens of the flow: the filter tree (city →
 * neighborhood, built from the places tree), the places with where they are, and the
 * chosen filter ids. In an app the chosen ids live in your store or the URL.
 */
import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { TreeNode } from 'react-native-tree-multi-select';

import { PLACES } from '../../data';

/** Cities with their neighborhoods; a city without neighborhoods is a leaf. */
export const FILTER_TREE: TreeNode[] = PLACES.map((city) => {
  const neighborhoods = (city.children ?? []).filter((child: TreeNode) => child.children);
  return {
    id: city.id,
    name: city.name,
    children: neighborhoods.length
      ? neighborhoods.map((n: TreeNode) => ({ id: n.id, name: n.name }))
      : undefined,
  };
});

export type Place = {
  id: string;
  name: string;
  emoji: string;
  cityId: string;
  cityName: string;
  areaId?: string;
  areaName?: string;
};

export const ALL_PLACES: Place[] = PLACES.flatMap((city) =>
  (city.children ?? []).flatMap((child: TreeNode) =>
    child.children
      ? child.children.map((place: TreeNode) => ({
          id: place.id,
          name: place.name,
          emoji: place.emoji,
          cityId: city.id,
          cityName: city.name,
          areaId: child.id,
          areaName: child.name,
        }))
      : [
          {
            id: child.id,
            name: child.name,
            emoji: child.emoji,
            cityId: city.id,
            cityName: city.name,
          },
        ],
  ),
);

/** Places matching the ticked ids (a ticked city or neighborhood); all of them for none. */
export function filterPlaces(ids: string[]) {
  if (!ids.length) return ALL_PLACES;
  const picked = new Set(ids);
  return ALL_PLACES.filter(
    (place) => picked.has(place.cityId) || (place.areaId !== undefined && picked.has(place.areaId)),
  );
}

type FiltersValue = { ids: string[]; setIds: (ids: string[]) => void };

const FiltersContext = createContext<FiltersValue | null>(null);

export function FiltersProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const value = useMemo(() => ({ ids, setIds }), [ids]);
  return <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>;
}

export function useFilters() {
  const value = useContext(FiltersContext);
  if (!value) throw new Error('useFilters must be used inside FiltersProvider');
  return value;
}
