import { Item } from '../gilded-rose';
import { AbstractItemUpdater } from './item-updater';

export class NormalItemUpdater extends AbstractItemUpdater {
  protected updateQuality(item: Item): void {
    this.decreaseQuality(item, item.sellIn < 0 ? 2 : 1);
  }
}