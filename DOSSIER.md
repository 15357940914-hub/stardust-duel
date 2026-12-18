# Stardust Duel — Entry Dossier

## Game
Stardust Duel （星尘对决） is an original turn-based card battler. The player is a Stardust Knight fighting a Shadow Warden. Each turn grants 3 energy and draws 2 cards. Attack cards deal damage, defense cards grant stacking shield that absorbs damage first, and healing cards restore HP. First side to reduce the opponent to 0 HP wins.

## Screens
- Title screen with rules summary
- Battle table: opponent hand (face-down), player hand, HP bars, shield, deck counts, energy dots, combat log
- Win screen and loss screen with turn count and remaining HP

## Cards
Star Slash, Comet Fist, Supernova, Light Shield, Star Ring Wall, Moonlight Heal, Star Spring, Meteor Shower (damage + draw).

## Opponent AI
Heals when at low HP, otherwise plays its highest-damage affordable attack, otherwise any affordable card.

## Tech
Single static HTML file, no network requests, keyboard/mouse friendly, runs offline in a desktop browser. `node main.ts` copies `game/` to `out/`.

## License
MIT.
