import { describe, expect, it } from 'vitest';
import { arFaker, createArabicFaker } from '../src/index.js';

describe('ar-faker deterministic generation', () => {
  it('produces identical sequences when initialized with the same seed', () => {
    const a = createArabicFaker({ seed: 2026 });
    const b = createArabicFaker({ seed: 2026 });

    expect(a.person('EG')).toEqual(b.person('EG'));
    expect(a.company()).toBe(b.company());
    expect(a.address('SA')).toBe(b.address('SA'));
  });

  it('generates reproducible ASCII emails only on reserved example domains', () => {
    const emails = (seed: number) => {
      const faker = createArabicFaker({ seed });
      return Array.from({ length: 20 }, () => faker.email());
    };

    const sample = emails(2026);
    expect(sample).toEqual(emails(2026));
    expect(sample).not.toEqual(emails(2027));
    expect(new Set(sample).size).toBeGreaterThan(1);
    for (const address of sample) {
      expect(address).toMatch(/^[a-z0-9]+@example\.(com|org|net)$/);
    }
  });

  it('generates realistic Arabic male and female names', () => {
    const faker = createArabicFaker({ seed: 10 });
    const male = faker.fullName('male');
    const female = faker.fullName('female');

    expect(male).toMatch(/^[\p{Script=Arabic}\s]+$/u);
    expect(female).toMatch(/^[\p{Script=Arabic}\s]+$/u);
    expect(male.split(' ').length).toBeGreaterThanOrEqual(2);
  });

  it('generates valid mobile phone numbers for EG, SA, AE, KW, QA, BH, OM, JO', () => {
    const faker = createArabicFaker({ seed: 77 });

    expect(faker.phone('EG')).toMatch(/^\+201[0125]\d{8}$/);
    expect(faker.phone('SA')).toMatch(/^\+9665\d{8}$/);
    expect(faker.phone('AE')).toMatch(/^\+9715[024568]\d{7}$/);
    expect(faker.phone('KW')).toMatch(/^\+965[569]\d{7}$/);
    expect(faker.phone('QA')).toMatch(/^\+974[3567]\d{7}$/);
    expect(faker.phone('BH')).toMatch(/^\+973[36]\d{7}$/);
    expect(faker.phone('OM')).toMatch(/^\+968[79]\d{7}$/);
    expect(faker.phone('JO')).toMatch(/^\+9627[789]\d{7}$/);
  });

  it('generates composite person, city, address, and company records via default export', () => {
    const person = arFaker.person('EG');

    expect(person.fullName.length).toBeGreaterThan(3);
    expect(person.phone).toMatch(/^\+20/);
    expect(person.city.length).toBeGreaterThan(2);
    expect(person.address).toContain(person.city);
  });
});

describe('ar-faker unknown country guard', () => {
  it('throws RangeError instead of crashing or returning undefined', () => {
    const faker = createArabicFaker({ seed: 1 });
    for (const code of ['constructor', '__proto__', 'XX'] as never[]) {
      expect(() => faker.city(code)).toThrow(RangeError);
      expect(() => faker.phone(code)).toThrow(RangeError);
      expect(() => faker.person(code)).toThrow(RangeError);
    }
  });
});
