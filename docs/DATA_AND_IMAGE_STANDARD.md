# Data and image standard

## Scope

Target: all 719 entries in the in-game library of Dragon Quest Monsters: Joker 3 Professional. The number 719 is the project target, not a claim that all records have already been collected.

## Required record fields

- `number`: in-game library number (integer, 1–719)
- `name`: Japanese in-game name
- `family`: in-game family
- `rank`: in-game rank
- `size`: S / M / G / 超G
- `image`: path to the reviewed in-game model capture, or null until available
- `source`: provenance note for the metadata

## Image acceptance

1. Image must depict the correct monster's actual in-game 3D model.
2. Use a consistent camera angle, scale, background and crop.
3. Keep the whole model visible; do not crop horns, wings, tails or weapons.
4. Do not use generated images, unrelated fan art, strategy-book portraits, or generic placeholders as if they were captures.
5. A missing image remains null and is shown as awaiting capture.
6. Record capture provenance and review status before marking an image complete.

## Copyright and source handling

Do not commit ROMs, decrypted game archives, extracted proprietary model files, or other game binaries. Prefer screenshots captured by the maintainer from a lawful game copy. The project is unofficial and not endorsed by Square Enix or Nintendo.
