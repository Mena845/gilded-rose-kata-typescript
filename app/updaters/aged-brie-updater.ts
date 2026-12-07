import { Item } from '../gilded-rose';
import { AbstractItemUpdater } from './item-updater';

export class AgedBrieUpdater extends AbstractItemUpdater {
  protected updateQuality(item: Item): void {
    this.increaseQuality(item, item.sellIn < 0 ? 2 : 1);
  }
}