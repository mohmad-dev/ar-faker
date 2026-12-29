import {
  CITIES_BY_COUNTRY,
  COMPANY_CORES,
  COMPANY_PREFIXES,
  COMPANY_SECTORS,
  FEMALE_FIRST_NAMES,
  LAST_NAMES,
  MALE_FIRST_NAMES,
  STREETS,
  type ArabFakerCountry,
} from './data.js';
import { SeededRandom } from './prng.js';

export type Gender = 'male' | 'female';

export interface ArabicFakerOptions {
  seed?: number;
}

export interface FakeArabicPerson {
  firstName: string;
  lastName: string;
  fullName: string;
  gender: Gender;
  country: ArabFakerCountry;
  city: string;
  phone: string;
  address: string;
}

const EMAIL_DOMAINS = ['example.com', 'example.org', 'example.net'] as const;
const COUNTRIES: readonly ArabFakerCountry[] = ['EG', 'SA', 'AE', 'KW', 'QA', 'BH', 'OM', 'JO'];

function resolveCountry(country: ArabFakerCountry | undefined, rng: SeededRandom): ArabFakerCountry {
  if (country === undefined) return rng.pick(COUNTRIES);
  // Runtime guard for JS callers: an unknown code (including inherited
  // Object.prototype names like "constructor") must fail loudly instead
  // of crashing inside pick() or returning undefined from phone().
  if (!COUNTRIES.includes(country)) {
    throw new RangeError(
      `Unsupported country '${country}', expected one of ${COUNTRIES.join(', ')}.`,
    );
  }
  return country;
}

export class ArabicFaker {
  private readonly rng: SeededRandom;

  constructor(options: ArabicFakerOptions = {}) {
    this.rng = new SeededRandom(options.seed ?? 123456);
  }

  firstName(gender?: Gender): string {
    const resolved = gender ?? (this.rng.next() < 0.5 ? 'male' : 'female');
    return resolved === 'male'
      ? this.rng.pick(MALE_FIRST_NAMES)
      : this.rng.pick(FEMALE_FIRST_NAMES);
  }

  lastName(): string {
    return this.rng.pick(LAST_NAMES);
  }

  fullName(gender?: Gender): string {
    return `${this.firstName(gender)} ${this.lastName()}`;
  }

  city(country?: ArabFakerCountry): string {
    const code = resolveCountry(country, this.rng);
    return this.rng.pick(CITIES_BY_COUNTRY[code]);
  }

  email(): string {
    return `user${this.rng.digits(10)}@${this.rng.pick(EMAIL_DOMAINS)}`;
  }

  phone(country?: ArabFakerCountry): string {
    const code = resolveCountry(country, this.rng);
    switch (code) {
      case 'EG':
        return `+201${this.rng.pick(['0', '1', '2', '5'])}${this.rng.digits(8)}`;
      case 'SA':
        return `+9665${this.rng.digits(8)}`;
      case 'AE':
        return `+9715${this.rng.pick(['0', '2', '4', '5', '6', '8'])}${this.rng.digits(7)}`;
      case 'KW':
        return `+965${this.rng.pick(['5', '6', '9'])}${this.rng.digits(7)}`;
      case 'QA':
        return `+974${this.rng.pick(['3', '5', '6', '7'])}${this.rng.digits(7)}`;
      case 'BH':
        return `+973${this.rng.pick(['3', '6'])}${this.rng.digits(7)}`;
      case 'OM':
        return `+968${this.rng.pick(['7', '9'])}${this.rng.digits(7)}`;
      case 'JO':
        return `+9627${this.rng.pick(['7', '8', '9'])}${this.rng.digits(7)}`;
    }
  }

  address(country?: ArabFakerCountry): string {
    const building = this.rng.int(1, 180);
    const street = this.rng.pick(STREETS);
    const cityName = this.city(country);
    return `${building} ${street}، ${cityName}`;
  }

  company(): string {
    return `${this.rng.pick(COMPANY_PREFIXES)} ${this.rng.pick(COMPANY_CORES)} ${this.rng.pick(COMPANY_SECTORS)}`;
  }

  person(country?: ArabFakerCountry): FakeArabicPerson {
    const resolvedCountry = resolveCountry(country, this.rng);
    const gender: Gender = this.rng.next() < 0.5 ? 'male' : 'female';
    const first = this.firstName(gender);
    const last = this.lastName();
    const cityName = this.city(resolvedCountry);
    const building = this.rng.int(1, 180);

    return {
      firstName: first,
      lastName: last,
      fullName: `${first} ${last}`,
      gender,
      country: resolvedCountry,
      city: cityName,
      phone: this.phone(resolvedCountry),
      address: `${building} ${this.rng.pick(STREETS)}، ${cityName}`,
    };
  }
}

export function createArabicFaker(options: ArabicFakerOptions = {}): ArabicFaker {
  return new ArabicFaker(options);
}
