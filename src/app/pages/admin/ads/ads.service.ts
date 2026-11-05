import { Injectable } from '@angular/core';

export interface AdItem {
  id: string;
  name: string;
  fileUrl?: string; // data URL preview or external URL
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class AdsService {
  private storageKey = 'admin_ads';

  list(): AdItem[] {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return [];
    try {
      return JSON.parse(raw) as AdItem[];
    } catch {
      return [];
    }
  }

  seedIfEmpty(): void {
    const items = this.list();
    if (items.length > 0) return;
    const samples = [
      { name: 'Баннер Soliq #1', fileUrl: 'https://picsum.photos/seed/ad1/640/360' },
      { name: 'Баннер Soliq #2', fileUrl: 'https://picsum.photos/seed/ad2/640/360' },
      { name: 'Баннер Soliq #3', fileUrl: 'https://picsum.photos/seed/ad3/640/360' },
      { name: 'Баннер Soliq #4', fileUrl: 'https://picsum.photos/seed/ad4/640/360' },
      { name: 'Баннер Soliq #5', fileUrl: 'https://picsum.photos/seed/ad5/640/360' },
    ];
    const seeded = samples.map(s => ({
      id: crypto.randomUUID(),
      name: s.name,
      fileUrl: s.fileUrl,
      createdAt: new Date().toISOString(),
    }));
    localStorage.setItem(this.storageKey, JSON.stringify(seeded));
  }

  getById(id: string): AdItem | undefined {
    return this.list().find(i => i.id === id);
  }

  create(partial: Omit<AdItem, 'id' | 'createdAt'>): AdItem {
    const item: AdItem = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      name: partial.name,
      fileUrl: partial.fileUrl,
    };
    const items = this.list();
    items.unshift(item);
    localStorage.setItem(this.storageKey, JSON.stringify(items));
    return item;
  }

  update(id: string, updates: Partial<Omit<AdItem, 'id' | 'createdAt'>>): AdItem | undefined {
    const items = this.list();
    const idx = items.findIndex(i => i.id === id);
    if (idx === -1) return undefined;
    items[idx] = { ...items[idx], ...updates };
    localStorage.setItem(this.storageKey, JSON.stringify(items));
    return items[idx];
  }

  delete(id: string): void {
    const items = this.list().filter(i => i.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }
}


