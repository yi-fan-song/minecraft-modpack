# Configuration Tuning & Conflict-Free Keybinds

Apply these settings after launching once so each mod generates schema-valid defaults. For server configs, place finalized copies in `defaultconfigs/` inside `pike-and-sigil/` and run `packwiz refresh` so every co-op player & world inherits them.

---

## 1. Recommended Config Tweaks

### Iron's Spells 'n Spellbooks (`defaultconfigs/irons_spellbooks-server.toml`)
- Raise cooldown multipliers (`1.35x`–`1.5x`) on heavy AoE spells (*Fireball*, *Chain Lightning*, *Meteor*, *Black Hole*) to keep magic low-fantasy and preserve pike-and-shot army tactics.
- Consider disabling flight/long-range recall spells (*Angel Wings*, etc.) so castle walls, rivers, and supply lines stay meaningful.
- *(Note: `kubejs/server_scripts/low_fantasy_balance.js` already sets starting player `spell_power` to `0.8` and `mana_regen` to `0.75`.)*

### PlayerRevive (`config/playerrevive-server.json`)
- `banPlayerAfter`: `false`
- `bleedOutTime`: `120`–`180` seconds
- `reviveTime`: `5` seconds
- `healthAfterRevive`: `6` (3 hearts)

### Tectonic (`config/tectonic.json`)
- Keep valleys wide and rivers broad for cavalry charges and HYW warships; soften extreme jagged cliffs if needed.

### Xaero's Minimap
- Optionally enable fair-play / disable hostile radar dots so scouting, watchtowers, and **Freecam** recon matter.

### FTB Chunks (`defaultconfigs/ftbchunks-world.snbt`)
- Set `max_force_loaded_chunks` to `16`–`25` per team so your Town Hall workers stay active while you campaign abroad.
- Toggle `allow_explosions_in_protected_chunks` to `true` if you want enemy faction cannons to be able to breach your own fortress walls.

### Sophisticated Backpacks (`config/sophisticatedbackpacks-server.toml`)
- Disable `inception_upgrade` and cap stack upgrades at tier 1–2 so horse-drawn supply carts (*AstikorCarts Redux*) and warehouses stay essential.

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
