import { Item } from '../gilded-rose';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { ConjuredItemUpdater } from './conjured-item-updater';
import { ItemUpdater } from './item-updater';
import { NormalItemUpdater } from './normal-item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

export const AGED_BRIE = 'Aged Brie';
export const BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';
export const SULFURAS = 'Sulfuras, Hand of Ragnaros';
export const CONJURED_PREFIX = 'Conjured';

export function updaterFor(item: Item): ItemUpdater {
  if (item.name === AGED_BRIE) return new AgedBrieUpdater();
  if (item.name === BACKSTAGE_PASS) return new BackstagePassUpdater();
  if (item.name === SULFURAS) return new SulfurasUpdater();
  if (item.name.startsWith(CONJURED_PREFIX)) return new ConjuredItemUpdater();
  return new NormalItemUpdater();
}