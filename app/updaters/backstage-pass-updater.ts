import { Item } from '../gilded-rose';
import { AbstractItemUpdater, MIN_QUALITY } from './item-updater';

export class BackstagePassUpdater extends AbstractItemUpdater {
  protected updateQuality(item: Item): void {
    if (item.sellIn < 0) {
      item.quality = MIN_QUALITY;
      return;
    }
    // sellIn a déjà été décrémenté
    if (item.sellIn < 5) {
      this.increaseQuality(item, 3);
    } else if (item.sellIn < 10) {
      this.increaseQuality(item, 2);
    } else {
      this.increaseQuality(item, 1);
    }
  }
}