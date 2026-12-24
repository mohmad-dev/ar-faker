import { createArabicFaker } from './faker.js';

export { ArabicFaker, createArabicFaker } from './faker.js';
export type { ArabicFakerOptions, FakeArabicPerson, Gender } from './faker.js';
export type { ArabFakerCountry } from './data.js';

export const arFaker = createArabicFaker();
