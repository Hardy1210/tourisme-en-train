import { describe, expect, it } from 'vitest';
import { pageVisible } from './page-visible';

describe('pageVisible', () => {
  it('au début : la première page', () => {
    expect(pageVisible(0, 390, 2)).toBe(0);
  });
  it('un peu moins de la moitié glissée : encore la première', () => {
    expect(pageVisible(194, 390, 2)).toBe(0);
  });
  it('un peu plus de la moitié glissée : la deuxième', () => {
    expect(pageVisible(196, 390, 2)).toBe(1);
  });
  it('rebond au-delà de la dernière page : la dernière', () => {
    expect(pageVisible(900, 390, 2)).toBe(1);
  });
  it('rebond avant la première (défilement négatif sur iPhone) : la première', () => {
    expect(pageVisible(-40, 390, 2)).toBe(0);
  });
  it('largeur pas encore mesurée : la première', () => {
    expect(pageVisible(300, 0, 2)).toBe(0);
  });
});
