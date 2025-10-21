import type { Items } from "@/types/global";

const toArray = (v: number | number[] | undefined | null) =>
  v == null ? [] : Array.isArray(v) ? v : [v];

const canAccess = (levels: number[] | undefined, userLevels: number[]) =>
  !levels || levels.length === 0 || levels.some((l) => userLevels.includes(l));

export function filterMenusByLevel(menus: Items[], userLevels: number | number[]) {
  const uLevels = toArray(userLevels);

  return menus.reduce<Items[]>((acc, section) => {
    if (!canAccess(section.levels, uLevels)) return acc;

    const filteredItems = (section.items ?? []).filter((item) => canAccess(item.levels, uLevels));

    if (filteredItems.length === 0) return acc;

    acc.push({ ...section, items: filteredItems });
    return acc;
  }, []);
}
