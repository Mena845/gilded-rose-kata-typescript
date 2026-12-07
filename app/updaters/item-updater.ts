import { Item } from '../gilded-rose';

export interface ItemUpdater {
  update(item: Item): void;
}

export const MIN_QUALITY = 0;
export const MAX_QUALITY = 50;

export abstract class AbstractItemUpdater implements ItemUpdater {
  update(item: Item): void {
    item.sellIn -= 1;
    this.updateQuality(item);
  }

  protected abstract updateQuality(item: Item): void;

  protected increaseQuality(item: Item, amount = 1): void {
    if (item.quality < MAX_QUALITY) {
      item.quality = Math.min(MAX_QUALITY, item.quality + amount);
    }
  }

  protected decreaseQuality(item: Item, amount = 1): void {
    item.quality = Math.max(MIN_QUALITY, item.quality - amount);
  }
}