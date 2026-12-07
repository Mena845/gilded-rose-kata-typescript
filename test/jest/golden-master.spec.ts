import { Item, GildedRose } from '@/gilded-rose';
import { LegacyGildedRose } from '../legacy/legacy-gilded-rose';
import { describe, it } from 'node:test';

describe('Golden master', () => {
  it('se comporte comme le code legacy', () => {
    const names = ['foo', 'Aged Brie', 'Backstage passes to a TAFKAL80ETC concert', 'Sulfuras, Hand of Ragnaros'];
    let checked = 0;
    for (const name of names) {
      const qualities = name.startsWith('Sulfuras') ? [80] : Array.from({ length: 51 }, (_, i) => i);
      for (const quality of qualities) {
        for (let sellIn = -3; sellIn <= 25; sellIn++) {
          const legacy = new Item(name, sellIn, quality);
          const refactored = new Item(name, sellIn, quality);
          const legacyShop = new LegacyGildedRose([legacy]);
          const shop = new GildedRose([refactored]);
          for (let day = 1; day <= 30; day++) {
            legacyShop.updateQuality();
            shop.updateQuality();
            if (legacy.sellIn !== refactored.sellIn || legacy.quality !== refactored.quality) {
              throw new Error(`Écart pour ${name} (${sellIn}, ${quality}) au jour ${day}`);
            }
            checked++;
          }
        }
      }
    }
    expect(checked).toBeGreaterThan(10000);
  });
});

function expect(checked: number) {
  return {
    toBeGreaterThan(expected: number) {
      if (checked <= expected) {
        throw new Error(`Attendu ${checked} à être supérieur à ${expected}`);
      }
    },
  };
}
