# Configuration Tuning & Conflict-Free Keybinds

These settings ship in the pack's `config/` folder, so the server and every player get them through Packwiz. To change one, edit the file, run `packwiz refresh` inside `pike-and-sigil/`, and push. Restart the server to apply it.

---

## 1. Config Tweaks

### Iron's Spells 'n Spellbooks (`config/irons_spellbooks_spell_config/irons_spellbooks/<spell>.json`)
- Cooldowns are 1.5x the mod's defaults: *Fireball* 37.5s, *Chain Lightning* 30s, *Black Hole* 180s, *Starfall* 24s.
- *Angel Wings* and *Recall* are disabled so castle walls, rivers, and supply lines stay meaningful.
- *(Note: `kubejs/server_scripts/low_fantasy_balance.js` already sets starting player `spell_power` to `0.8` and `mana_regen` to `0.75`.)*

### PlayerRevive (`config/playerrevive.json`)
- `bleedTime`: `3000` ticks (150 seconds)
- `healthAfter`: `6` (3 hearts)
- Reviving takes about 5 seconds and death never bans, which are the mod's defaults.

### FTB Chunks (`config/ftbchunks-world.snbt`)
- `def_allow_explosions`: `true`, so enemy cannons can breach claimed fortress walls. This is the default for new teams.
- `max_force_loaded_chunks`: `25`, the mod's default.

### Sophisticated Backpacks (`kubejs/server_scripts/low_fantasy_balance.js`)
- The Inception Upgrade and stack upgrades above tier 2 have no recipes, so horse-drawn supply carts (*AstikorCarts Redux*) and warehouses stay essential.

### Not set by the pack
- **Tectonic** (`config/tectonic.json`): keep valleys wide and rivers broad for cavalry charges and HYW warships. Changes only affect new chunks, so settle them before pre-generating the map.
- **Xaero's Minimap**: optionally enable fair-play / disable hostile radar dots so scouting, watchtowers, and **Freecam** recon matter.

---

## 2. Conflict-Free Keybind Matrix

Use **Controlling** in the Controls menu to resolve conflicts quickly:

| Action | Mod | Recommended Key |
| :--- | :--- | :--- |
| **RTS Command Mode Toggle** | Hundred Years Warfare | `Tab` *(or `H`)* |
| **Command Wheel (Hold)** | Hundred Years Warfare | `Left Alt` |
| **Spell Wheel (Hold)** | Iron's Spells 'n Spellbooks | `R` |
| **Quick Cast Selected Spell** | Iron's Spells 'n Spellbooks | `Mouse Button 4` *(or `V`)* |
| **Reload Musket** | Musket Mod | *(Right-click hold)* |
| **Better Combat Attack / Offhand** | Better Combat | Default (`LMB` / `F`) |
| **Push-to-Talk / Voice GUI** | Simple Voice Chat | `Caps Lock` / `G` |
| **World Map / Waypoint** | Xaero's World Map & Minimap | `M` / `N` |
| **Freecam Recon Toggle** | Freecam | `F6` |
| **FTB Quests Book** | FTB Quests | `K` |
| **Field Backpack** | Sophisticated Backpacks | `B` |
| **Attach / Detach Supply Cart** | AstikorCarts Redux | `Y` |
