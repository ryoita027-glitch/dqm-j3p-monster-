# DQM J3P Monster Encyclopedia

An unofficial, Japanese-first local encyclopedia for Dragon Quest Monsters: Joker 3 Professional.

## Run locally

Requirements: Node.js 18 or later. No npm packages are required.

### Windows
1. Download the repository as a ZIP and extract it.
2. Double-click `start-local.bat`.
3. The browser opens `http://localhost:4173`.

### macOS / Linux
1. Download and extract the repository.
2. Run `./start-local.sh` or `npm start` in the extracted folder.
3. Open `http://localhost:4173`.

Keep the terminal window open while using the encyclopedia. Press Ctrl+C to stop the server.

### Open on a phone on the same Wi-Fi

The server listens on the local network. Run the launcher on the PC, then open the LAN address printed in the terminal on the phone. Both devices must be connected to the same Wi-Fi network. The PC firewall may ask permission for private networks; allow it only on a trusted home network.

The server serves read-only static files; it does not expose file upload or write operations.

## Current project scope

- Search by monster name or library number.
- Filter by family, rank, and size.
- Open a detail panel for synthesis, traits, skills, and acquisition information.
- Responsive layout for PC and mobile.
- Target roster: exactly 719 in-game library entries.
- Target imagery: one reviewed capture of each monster's actual in-game 3D model.

## Data quality

The record schema is documented in `docs/MONSTER_RECORD_SCHEMA.md`. Run `npm run validate:data` to check catalog integrity. An incomplete roster is reported as incomplete rather than treated as an error; invalid or duplicate records fail validation.

Unknown facts must remain unfilled until confirmed against the Professional version or the game itself. Do not infer facts from another DQM title.

## Image policy

Use captures of the actual in-game 3D model, consistently framed against a neutral background. Do not substitute generated art, unrelated artwork, or a different monster. Entries without a verified capture remain visibly marked as awaiting an image.

The repository does not include game ROMs, decrypted assets, or copyrighted game files. Captures must be supplied from a lawful copy of the game by the project maintainer. This is an unofficial fan project and is not affiliated with or endorsed by Square Enix or Nintendo.
