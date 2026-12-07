import { Item, GildedRose } from '@/gilded-rose';
import { describe, it, expect } from '@jest/globals';

const BRIE = 'Aged Brie';
const PASS = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const CONJURED = 'Conjured Mana Cake';

function update(name: string, sellIn: number, quality: number, days = 1): Item {
  const item = new Item(name, sellIn, quality);
  const shop = new GildedRose([item]);
  for (let i = 0; i < days; i++) shop.updateQuality();
  return item;
}

describe('Gilded Rose', () => {
  it('ne change pas le nom', () => {
    expect(update('foo', 5, 5).name).toBe('foo');
  });

  describe('article normal', () => {
    it('perd 1 de qualité et 1 jour', () => {
      const item = update('foo', 10, 20);
      expect(item.sellIn).toBe(9);
      expect(item.quality).toBe(19);
    });
    it('se dégrade deux fois plus vite après la date de péremption', () => {
      expect(update('foo', 0, 20).quality).toBe(18);
    });
    it('a une qualité jamais négative', () => {
      expect(update('foo', 5, 0).quality).toBe(0);
      expect(update('foo', 0, 1).quality).toBe(0);
    });
  });

  describe('Aged Brie', () => {
    it('gagne en qualité', () => {
      expect(update(BRIE, 5, 10).quality).toBe(11);
    });
    it('gagne 2 après la date de péremption', () => {
      expect(update(BRIE, 0, 10).quality).toBe(12);
    });
    it('ne dépasse jamais 50', () => {
      expect(update(BRIE, 5, 50).quality).toBe(50);
      expect(update(BRIE, 0, 49).quality).toBe(50);
    });
  });

  describe('Sulfuras', () => {
    it('ne change jamais', () => {
      const item = update(SULFURAS, 5, 80, 10);
      expect(item.sellIn).toBe(5);
      expect(item.quality).toBe(80);
      const expired = update(SULFURAS, -1, 80);
      expect(expired.sellIn).toBe(-1);
      expect(expired.quality).toBe(80);
    });
  });

  describe('Backstage passes', () => {
    it('+1 à plus de 10 jours', () => {
      expect(update(PASS, 11, 20).quality).toBe(21);
    });
    it('+2 à 10 jours ou moins', () => {
      expect(update(PASS, 10, 20).quality).toBe(22);
      expect(update(PASS, 6, 20).quality).toBe(22);
    });
    it('+3 à 5 jours ou moins', () => {
      expect(update(PASS, 5, 20).quality).toBe(23);
      expect(update(PASS, 1, 20).quality).toBe(23);
    });
    it('tombe à 0 après le concert', () => {
      expect(update(PASS, 0, 40).quality).toBe(0);
    });
    it('ne dépasse jamais 50', () => {
      expect(update(PASS, 3, 49).quality).toBe(50);
    });
  });

  describe('Conjured', () => {
    it('se dégrade deux fois plus vite', () => {
      const item = update(CONJURED, 10, 20);
      expect(item.sellIn).toBe(9);
      expect(item.quality).toBe(18);
    });
    it('se dégrade quatre fois plus vite après la date de péremption', () => {
      expect(update(CONJURED, 0, 20).quality).toBe(16);
    });
    it('a une qualité jamais négative', () => {
      expect(update(CONJURED, 5, 1).quality).toBe(0);
      expect(update(CONJURED, 0, 3).quality).toBe(0);
    });
  });

  it('met à jour tous les articles', () => {
    const items = [new Item('foo', 1, 1), new Item(BRIE, 1, 1)];
    new GildedRose(items).updateQuality();
    expect(items[0].quality).toBe(0);
    expect(items[1].quality).toBe(2);
  });
});