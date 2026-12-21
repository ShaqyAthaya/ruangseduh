export type MenuItem = { id: string; name: string; category: string; kind: string; description: string; price: number; tag?: string };

export const initialMenu: MenuItem[] = [
  { id: 'gula-aren', name: 'Susu Tetangga', category: 'milk', kind: 'espresso', description: 'Espresso, susu segar, dan gula aren rumah.', price: 24000, tag: 'Favorit' },
  { id: 'butterscotch', name: 'Kopi Butterscotch', category: 'milk', kind: 'milk', description: 'Kopi susu lembut dengan sentuhan butterscotch.', price: 28000, tag: 'Baru' },
  { id: 'kopi-hitam', name: 'Kopi Tetangga', category: 'black', kind: 'espresso', description: 'Espresso pilihan, disajikan sederhana dan berani.', price: 20000 },
  { id: 'cold-brew', name: 'Seduh Perlahan', category: 'black', kind: 'cold', description: 'Cold brew ringan dengan akhir rasa yang bersih.', price: 26000 },
  { id: 'cokelat', name: 'Cokelat Rumah', category: 'noncoffee', kind: 'chocolate', description: 'Cokelat pekat yang akrab, tanpa kopi.', price: 26000 },
  { id: 'teh-madu', name: 'Teh Madu', category: 'noncoffee', kind: 'tea', description: 'Teh harum dengan manis madu yang lembut.', price: 22000 },
  { id: 'roti-bakar', name: 'Roti Sore', category: 'snack', kind: 'caramel', description: 'Roti panggang hangat dengan karamel tipis.', price: 18000 },
  { id: 'cookies', name: 'Kukis Teman Ngopi', category: 'snack', kind: 'creamer', description: 'Kukis renyah untuk menemani jeda.', price: 15000 },
];

export function filterMenu(items: MenuItem[], category: string, kind: string) {
  return items.filter((item) => (category === 'all' || item.category === category) && (kind === 'all' || item.kind === kind));
}

export function readStoredMenu(raw: string | null): MenuItem[] {
  if (!raw) return initialMenu;
  try {
    const value: unknown = JSON.parse(raw);
    const categories = ['milk', 'black', 'noncoffee', 'snack'];
    const kinds = ['espresso', 'milk', 'cold', 'chocolate', 'caramel', 'creamer', 'tea'];
    return Array.isArray(value) && value.every((item) => item && typeof item.id === 'string' && typeof item.name === 'string' && typeof item.description === 'string' && typeof item.price === 'number' && item.price >= 0 && categories.includes(item.category) && kinds.includes(item.kind) && (item.tag === undefined || typeof item.tag === 'string')) ? value : initialMenu;
  } catch { return initialMenu; }
}
