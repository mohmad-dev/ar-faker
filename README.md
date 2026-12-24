# @mohmad-dev/ar-faker

[![CI](https://img.shields.io/github/actions/workflow/status/mohmad-dev/ar-faker/ci.yml?branch=main&label=tests&style=flat-square)](https://github.com/mohmad-dev/ar-faker/actions)
[![License](https://img.shields.io/github/license/mohmad-dev/ar-faker?style=flat-square)](LICENSE)

Zero-dependency **deterministic Arabic fake data generator** for tests, seeders, and UI prototypes across Egypt and GCC/Levant (`EG, SA, AE, KW, QA, BH, OM, JO`).

## Installation

```bash
npm install -D @mohmad-dev/ar-faker
```

## Usage

```ts
import { arFaker, createArabicFaker } from '@mohmad-dev/ar-faker';

arFaker.person('EG');
// {
//   firstName: 'أحمد',
//   lastName: 'منصور',
//   fullName: 'أحمد منصور',
//   gender: 'male',
//   country: 'EG',
//   city: 'القاهرة',
//   phone: '+2010...',
//   address: '42 شارع التحرير، القاهرة'
// }

// Deterministic seeded generator for reproducible tests:
const seeded = createArabicFaker({ seed: 2026 });
seeded.company();   // "مجموعة النور للتقنية"
seeded.phone('SA'); // "+9665..."
```

## Scripts

```bash
npm run typecheck
npm test
npm run build
```

## License

MIT © [mohmad-dev](https://github.com/mohmad-dev)
