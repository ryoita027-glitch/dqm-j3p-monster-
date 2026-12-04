# 719-entry roster audit

## Scope confirmation

The project scope is the in-game library, not every monster species mentioned in books or collaboration material.

- The Professional wiki states that the in-game library has entries numbered 1–719, while the anniversary book counts 725 species.
- The Professional monster-list page explicitly labels its count as 719 library monsters.
- The guide site lists additional collaboration entries after the library cutoff. Those must not be imported into the 719-entry catalog.

## Confirmed terminal entries

Cross-check these entries against the two references below:

| Library no. | Japanese name | Scope |
|---:|---|---|
| 717 | ダークドレアム | Included |
| 718 | WORLD | Included |
| 719 | 魔界神マデュラーシャ | Included |

## Explicit exclusions from the library catalog

The guide table lists these after the library range. They are not part of this project's 719 records:

| Listed no. | Japanese name | Reason |
|---:|---|---|
| 720 | ブラス | Collaboration / outside library |
| 721 | チウ | Collaboration / outside library |
| 722 | ゴメちゃん | Book / distribution listing outside library |
| 722–725 | キルバーン、ミストバーン、大魔王バーン、鬼眼王バーン | Collaboration entries outside library; numbering in this table is not a valid extension of the 719 library |

Do not use the external table's post-719 numbering as library numbers. It also contains a duplicate 722 label for ゴメちゃん and キルバーン, which is another reason to treat it as a scope cross-check rather than blindly import its IDs.

## Known source-data hazard

A separate public game-data dump contains internal species IDs and extra entries that do not map one-to-one to the in-game library. Its `id` field must not be copied into `number` without a verified mapping. The canonical library number is the value displayed in the in-game library.

## Current status

- [x] Confirm target count and terminal library number.
- [x] Identify the post-719 excluded entries and document why they are excluded.
- [ ] Transcribe all 719 names with their exact library numbers.
- [ ] Compare all 719 rows against a second independent reference.
- [ ] Resolve every gap, duplicate, spelling variant, and source disagreement before populating `data/monsters.json`.

## References

- [DQM J3 Professional Wiki — Monsters](https://dqm.mtwildwood.net/ja/joker3pro/monsters/) — states 719 library entries.
- [DQM J3 Professional Wiki — Game overview](https://dqm.mtwildwood.net/ja/joker3pro/) — states the library is numbered 1–719 and the anniversary book counts 725 species.
- [攻略の虎 — SS-rank monster data](https://dragon-quest.jp/dqmj3/monster/ss.php) — includes numbered late entries and post-library collaboration rows.
- [極限攻略データベース — SS-rank monsters](https://kyokugen.info/dqmj3/monster/dqmj3_monster_l_ss.html) — independent cross-check of the 717–726 end of the numbering.

These sources establish the scope and provide cross-checks. They do not yet constitute a completed 719-row transcription.