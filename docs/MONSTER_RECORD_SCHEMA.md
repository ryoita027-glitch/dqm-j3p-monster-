# Monster record schema

The catalog stores only confirmed in-game library entries. A record is not considered complete merely because its name and number exist.

## Core fields

```json
{
  "number": 1,
  "name": "ゲーム内表記",
  "family": "スライム系",
  "rank": "F",
  "size": "S",
  "image": null,
  "imageStatus": "pending",
  "source": "確認に使用した資料・ゲーム内確認の記録"
}
```

- `number`: exact library number, 1–719.
- `name`: exact Japanese name shown in the game.
- `family`: one of the nine in-game families.
- `rank`: SS / S / A / B / C / D / E / F.
- `size`: S / M / G / 超G.
- `image`: relative path to a reviewed game capture, otherwise `null`.
- `imageStatus`: pending / captured / reviewed.
- `source`: provenance for the factual record.

## Detailed fields

```json
{
  "synthesis": {
    "type": "fixed | rank | family | special | not_breedable",
    "parents": ["親モンスター名"],
    "notes": "配合条件・例外"
  },
  "traits": [
    { "name": "特性名", "cost": 0, "description": "効果" }
  ],
  "skills": [
    { "name": "スキル名", "learnedByDefault": true, "notes": "" }
  ],
  "acquisition": {
    "method": ["配合", "スカウト", "イベント", "通信"],
    "locations": ["入手場所"],
    "conditions": ["解放条件・天候・時間など"]
  }
}
```

Optional fields may be omitted while research is incomplete. Unknown facts must remain empty or explicitly marked unknown; do not infer parents, traits, skills, or locations from a different game version.

## Completion rules

- Core record: all core fields verified.
- Image complete: correct in-game 3D model capture exists and has been reviewed.
- Detail complete: synthesis, traits, skills, and acquisition have been checked against Professional-version references or the game itself.
- Full encyclopedia complete: exactly 719 unique library numbers, 719 core records, 719 reviewed captures, and detail status disclosed per record.
