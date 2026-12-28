# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.1] - 2026-12-29

### Fixed

- `city()`, `phone()`, and `person()` now throw a `RangeError` for unknown
  country codes (including inherited `Object.prototype` names such as
  `"constructor"`) instead of crashing inside the picker or returning
  `undefined` typed as `string`.
- Dual ESM/CJS types in the `exports` map, `sideEffects: false`, and richer
  npm keywords.

## [1.0.0] - 2026-12-24

- Initial release.
