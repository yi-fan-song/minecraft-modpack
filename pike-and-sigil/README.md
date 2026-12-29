# Pike and Sigil

> **Minecraft `1.21.1` • NeoForge `21.1.269` • Co-op Pike & Shot + Low-Fantasy Warfare**  
> Built around **[Hundred Years Warfare](https://www.curseforge.com/minecraft/mc-mods/hundred-years-warfare)** (`0.8.1r-fix2`) + **Better Combat** + **Musket Mod** + **Iron's Spells 'n Spellbooks**

---

## Quick Install — Prism Launcher (Auto-Updating)

Every player in your co-op group sets this up **once**—after that, Prism Launcher automatically pulls mod, config, and KubeJS updates from GitHub every time you click **Launch**:

1. In **Prism Launcher**, click **Add Instance**:
   * **Name:** `Pike and Sigil`
   * **Minecraft Version:** `1.21.1`
   * **Mod Loader:** **NeoForge `21.1.269`**
2. Download `packwiz-installer-bootstrap.jar` from the [official releases page](https://github.com/packwiz/packwiz-installer-bootstrap/releases) and place it inside the instance's `.minecraft` folder (click **Folder** in Prism Launcher).
3. In Prism Launcher, open **Edit → Settings → Custom Commands**, check **Custom commands**, and set **Pre-launch command** to:
   ```text
   "$INST_JAVA" -jar packwiz-installer-bootstrap.jar https://raw.githubusercontent.com/yi-fan-song/minecraft-modpack/main/pike-and-sigil/pack.toml
   ```
   *(If you enable GitHub Pages on this repository, you can also use `https://yi-fan-song.github.io/minecraft-modpack/pike-and-sigil/pack.toml`.)*
4. Click **Launch**! Packwiz downloads all 58 mods + KubeJS balance scripts automatically and boots the game.

---

## Dedicated Co-op Server Setup

1. Install a **Minecraft `1.21.1` / NeoForge `21.1.269`** server (Java 21, **8–10 GB RAM**, `-XX:+UseZGC -XX:+ZGenerational`).
2. Download `packwiz-installer-bootstrap.jar` into your server root and run:
   ```bash
   java -jar packwiz-installer-bootstrap.jar -g -s server https://raw.githubusercontent.com/yi-fan-song/minecraft-modpack/main/pike-and-sigil/pack.toml
   ```
3. Open UDP port `24454` for **Simple Voice Chat**.
4. Pre-generate your campaign map before inviting players:
   ```text
   /chunky radius 2500
   /chunky start
   ```
5. On first join, create a shared party in **FTB Teams** (`/ftbteams party create`) and align everyone to the same **Hundred Years Warfare** faction so allied troops and artillery never friendly-fire.

---

## Co-op Squad Roles (2–6 Players)

| Officer Role | Key Mods | Responsibilities |
| :--- | :--- | :--- |
| **Field Marshal** | Hundred Years Warfare, Better Combat, Horseman, Xaero's Map | Leads infantry/cavalry formations in RTS mode & horseback; manages diplomacy and battle flags. |
| **Master Gunner & Sapper** | HYW Artillery/Ships, Musket Mod, AstikorCarts Redux | Runs cannons, trebuchets, ballistas, musketeer volleys, black-powder carts, and naval bombardments. |
| **Battle-Mage / Apothecary** | Iron's Spells 'n Spellbooks, PlayerRevive | Rare arcane specialist: Holy healing/buffs, Ice/Nature crowd control, Fire breach support, and combat revives. |
| **Quartermaster & Castellan** | HYW Workers/Warehouses, Farmer's Delight, Macaw's, Supplementaries | Builds gatehouses/fortresses, manages worker supply lines, and cooks campaign feasts. |

---

## Pack Highlights (58 Mods incl. Dependencies)

* **Core Warfare & Co-op:** Hundred Years Warfare (`0.8.1r-fix2`), FTB Teams, FTB Quests, FTB Chunks, PlayerRevive, Lootr, Simple Voice Chat.
* **Combat, Pike & Shot, Low-Fantasy:** Better Combat *(native HYW compat)*, Epic Knights, Musket Mod, Iron's Spells 'n Spellbooks *(native HYW compat, tuned down via KubeJS)*, Horseman.
* **Logistics & Fortification:** Farmer's Delight, AstikorCarts Redux, Sophisticated Backpacks & Storage, Small Ships, Macaw's Bridges/Doors/Fences/Roofs/Trapdoors, Supplementaries.
* **Worldgen, Recon & Atmosphere:** Tectonic, Geophilic, Xaero's World Map & Minimap, Freecam *(native HYW compat)*, Distant Horizons, Iris Shaders, Sound Physics Remastered, AmbientSounds.
* **UX & Army-Scale Performance:** KubeJS 7, JEI, Jade, Controlling, Sodium, Lithium, ModernFix, FerriteCore, ImmediatelyFast, Entity Culling, Chunky.

---

## Additional Docs

* [Campaign Quests Blueprint](docs/CAMPAIGN_QUESTS.md) — 5-Chapter Co-op FTB Quests outline & Role Bounties.
* [Config & Keybind Guide](docs/CONFIG_AND_KEYBINDS.md) — Low-fantasy server config tweaks & conflict-free keybind layout.
* [KubeJS Balance Script](kubejs/server_scripts/low_fantasy_balance.js) — Black-powder recipes, low-fantasy magic baseline, anti-creeper wall protection, and co-op onboarding.
