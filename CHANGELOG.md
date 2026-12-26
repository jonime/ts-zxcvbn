## [7.0.3](https://github.com/jonime/ts-zxcvbn/compare/v7.0.2...v7.0.3) (2026-12-26)


### Bug Fixes

* resolve ESM default imports under NodeNext and Node16 ([aa48f50](https://github.com/jonime/ts-zxcvbn/commit/aa48f509b977419df5754944db5af709a4adda58))

## [7.0.2](https://github.com/jonime/ts-zxcvbn/compare/v7.0.1...v7.0.2) (2026-09-06)


### Bug Fixes

* upgrade VitePress and remove dependency overrides ([5e4f528](https://github.com/jonime/ts-zxcvbn/commit/5e4f528ff6f401082163e64c3230a226387a5916))

## [7.0.1](https://github.com/jonime/ts-zxcvbn/compare/v7.0.0...v7.0.1) (2026-03-14)


### Bug Fixes

* Improve perfomance with frequency lists ([7b60522](https://github.com/jonime/ts-zxcvbn/commit/7b605222456508a4f6fc686af9f286d7ea6279ca))

# [7.0.0](https://github.com/jonime/ts-zxcvbn/compare/v6.1.1...v7.0.0) (2026-03-13)


* feat!: optional password lists and options-only API ([29f03b0](https://github.com/jonime/ts-zxcvbn/commit/29f03b0bda9a0d2c69884737543464c01f0ef198))


### BREAKING CHANGES

* The second argument must be an options object. Passing
an array of strings (legacy user_inputs) is no longer supported. The
default bundle no longer includes built-in password frequency lists;
pass options.passwords from ts-zxcvbn/frequencies/passwords or
ts-zxcvbn/frequencies/passwords-lite for common-password matching.

## [6.1.1](https://github.com/jonime/ts-zxcvbn/compare/v6.1.0...v6.1.1) (2026-03-11)


### Bug Fixes

* Fix crash which is caused by empty password ([b4457a7](https://github.com/jonime/ts-zxcvbn/commit/b4457a7364beca26c41b9b8a466ddb2b0dcb4898))

# [6.1.0](https://github.com/jonime/ts-zxcvbn/compare/v6.0.0...v6.1.0) (2026-03-10)


### Features

* Remove regex from repeat_match function ([b72d759](https://github.com/jonime/ts-zxcvbn/commit/b72d75962247be2483a7fbba42c92a9ded2a8bf0))

# [6.0.0](https://github.com/jonime/ts-zxcvbn/compare/v5.2.1...v6.0.0) (2026-03-10)


### Features

* Improve packaging ([2116eb1](https://github.com/jonime/ts-zxcvbn/commit/2116eb1dd19ff46ab220f3c7a4268ce88ce9e776))


### BREAKING CHANGES

* exports of name list are removed from the main entry export

## [5.2.1](https://github.com/jonime/ts-zxcvbn/compare/v5.2.0...v5.2.1) (2026-03-10)


### Bug Fixes

* Convert javscript files to typescript ([0296c42](https://github.com/jonime/ts-zxcvbn/commit/0296c429d28dba98f0edfc69151373caf0221c82))

# [5.2.0](https://github.com/jonime/ts-zxcvbn/compare/v5.1.1...v5.2.0) (2026-03-10)


### Features

* add optional name lists and enhance zxcvbn functionality ([c41971a](https://github.com/jonime/ts-zxcvbn/commit/c41971a19f4750de2633618691aadadd2eb7f365))

## [5.1.1](https://github.com/jonime/ts-zxcvbn/compare/v5.1.0...v5.1.1) (2026-03-10)


### Bug Fixes

* Fix the broken ESM bundling ([1675b8e](https://github.com/jonime/ts-zxcvbn/commit/1675b8e4c0c28fa5363d53cf9819b1525cb017cf))

# [5.1.0](https://github.com/jonime/ts-zxcvbn/compare/v5.0.2...v5.1.0) (2026-03-09)


### Bug Fixes

* release ESM support as 5.0.3 after mistaken 4.5.0 ([648cbac](https://github.com/jonime/ts-zxcvbn/commit/648cbac172b09e9e08cfd07d57e40f79661c2582))


### Features

* add support for ES modules and update build process ([53412c9](https://github.com/jonime/ts-zxcvbn/commit/53412c9e5b6185da94fe7e7a1a177f00bcbdaa6b))
* try to release a working version with ESM support ([1d1d09d](https://github.com/jonime/ts-zxcvbn/commit/1d1d09def73bd19fdcb7278d2a7a2e4ffc3e9b06))

# [4.5.0](https://github.com/jonime/ts-zxcvbn/compare/v4.4.2...v4.5.0) (2026-03-09)


### Bug Fixes

* release ESM support as 5.0.3 after mistaken 4.5.0 ([648cbac](https://github.com/jonime/ts-zxcvbn/commit/648cbac172b09e9e08cfd07d57e40f79661c2582))


### Features

* add support for ES modules and update build process ([53412c9](https://github.com/jonime/ts-zxcvbn/commit/53412c9e5b6185da94fe7e7a1a177f00bcbdaa6b))
* try to release a working version with ESM support ([1d1d09d](https://github.com/jonime/ts-zxcvbn/commit/1d1d09def73bd19fdcb7278d2a7a2e4ffc3e9b06))

# [4.5.0](https://github.com/jonime/ts-zxcvbn/compare/v4.4.2...v4.5.0) (2026-03-09)


### Bug Fixes

* release ESM support as 5.0.3 after mistaken 4.5.0 ([648cbac](https://github.com/jonime/ts-zxcvbn/commit/648cbac172b09e9e08cfd07d57e40f79661c2582))


### Features

* add support for ES modules and update build process ([53412c9](https://github.com/jonime/ts-zxcvbn/commit/53412c9e5b6185da94fe7e7a1a177f00bcbdaa6b))

## [4.5.1](https://github.com/jonime/ts-zxcvbn/compare/v4.5.0...v4.5.1) (2026-03-09)


### Bug Fixes

* release ESM support as 5.0.3 after mistaken 4.5.0 ([648cbac](https://github.com/jonime/ts-zxcvbn/commit/648cbac172b09e9e08cfd07d57e40f79661c2582))

# [5.0.2](https://github.com/jonime/ts-zxcvbn/compare/v5.0.1...v5.0.2) (current)

_(Version 4.5.0 was published by mistake; use 5.0.2 or later.)_
