# DQM J3P Monster Encyclopedia

An unofficial fan-made, Japanese-first encyclopedia for Dragon Quest Monsters: Joker 3 Professional.

## Goal

Build a searchable, responsive catalog for all 719 in-game library entries, with one authentic in-game 3D-model capture per monster.

## Current status

- [x] Repository initialized
- [ ] Verify the canonical 719-entry roster and in-game numbering (source datasets include additional non-library species)
- [x] Build the responsive encyclopedia UI
- [ ] Populate verified monster metadata after matching the exact 719 library sequence
- [x] Define detailed record fields for synthesis, traits, skills, and acquisition
- [x] Add a data validator for duplicate numbers, invalid categories, missing provenance, and missing image files
- [ ] Capture and review 3D-model images for all entries

## Data quality

The record schema is documented in `docs/MONSTER_RECORD_SCHEMA.md`. Run `npm run validate:data` to check catalog integrity. An incomplete roster is reported as incomplete rather than treated as an error; invalid or duplicate records fail validation.

## Image policy

The target image for each entry is a screenshot/capture of the monster's actual in-game 3D model, consistently framed against a neutral background. Do not substitute generated art, unrelated artwork, or a different monster. Entries without a verified capture must be visibly marked as awaiting an image.

The repository does not include game ROMs, decrypted assets, or copyrighted game files. Any game captures must be supplied from a lawful copy of the game by the project maintainer. Names, game content, and images remain the property of their respective rights holders. This is an unofficial fan project and is not affiliated with or endorsed by Square Enix or Nintendo.

## Development

Open `index.html` in a browser, or enable GitHub Pages from the repository's `main` branch (root).
