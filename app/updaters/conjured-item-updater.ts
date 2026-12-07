import { Item } from '../gilded-rose';
import { AbstractItemUpdater } from './item-updater';

export class ConjuredItemUpdater extends AbstractItemUpdater {
  protected updateQuality(item: Item): void {
    this.decreaseQuality(item, item.sellIn < 0 ? 4 : 2);
  }
}