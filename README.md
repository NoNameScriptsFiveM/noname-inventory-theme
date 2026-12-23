<div align="center">

<img src="docs/banner.jpg" alt="NoName Inventory — free ox_inventory theme" width="100%">

# NoName Inventory — free ox_inventory theme

**A full UI redesign for ox_inventory: glowing glass slots, category colors, search bar and filters. 2 files, no Lua to touch.**<br>
CSS only · ESX, QBCore, Qbox & standalone · tested on ox_inventory 2.44

![FiveM](https://img.shields.io/badge/FiveM-ready-65a1ff?style=flat-square)
![ox_inventory](https://img.shields.io/badge/ox_inventory-compatible-65a1ff?style=flat-square)
![Price](https://img.shields.io/badge/price-free-2ea043?style=flat-square)

[🛒 More scripts](https://nonamescripts.com) · [📄 Page](https://nonamescripts.com/scripts/ox-inventory-theme) · [💬 Discord](https://discord.gg/STDkcZeuqT)

</div>

<p align="center">
  <img src="docs/screenshots/1-inventory.jpg" width="49%" alt="Inventory">
  <img src="docs/screenshots/2-search-filters.jpg" width="49%" alt="Search and filters">
  <img src="docs/screenshots/3-shop.jpg" width="49%" alt="Shop">
  <img src="docs/screenshots/4-inventory-menus.jpg" width="49%" alt="Menus">
</p>

---

## 📥 Download

Download **`noname_inventory_theme.zip`** from the [latest release](https://github.com/NoNameScriptsFiveM/noname-inventory-theme/releases/latest) — the folder already has the right name. (Using **Code → Download ZIP** instead? Rename the folder to `noname_inventory_theme`.)

A free UI redesign for [ox_inventory](https://github.com/overextended/ox_inventory).

- Tinted glass slots with a **glow in each item's category color** (weapons, ammo, money, food, medical, valuables, drugs, tools)
- Glowing gradient panels, a soft light streak on the top edge, neon titles with icon badges
- Segmented weight gauge, pill quantity chips, keycap quick-access numbers (1-5)
- **Search bar + 6 category filters** on each inventory (optional add-on)
- Rounded action dock with icons, restyled tooltip, context menu, hotbar and item notifications
- Works with ESX, QBCore, QBox and standalone

**This package only contains the theme files. It does not include or modify any ox_inventory code (Lua or JS).**

## Files

| File | What it is |
|---|---|
| `web/build/assets/noname-inventory.css` | The theme (required) |
| `web/build/assets/noname-extras.js` | Search bar + category filters (optional) |

## Install (2 minutes)

1. Copy both files from `web/build/assets/` into `ox_inventory/web/build/assets/`.
2. Open `ox_inventory/web/build/index.html`:
   - **Replace** the stylesheet line
     `<link rel="stylesheet" href="./assets/index-XXXXXXXX.css">` (recent ox builds name it just `./assets/index.css`)
     with:
     ```html
     <link rel="stylesheet" href="./assets/noname-inventory.css">
     <script src="./assets/noname-extras.js" defer></script>
     ```
     (skip the `<script>` line if you don't want the search bar and filters)
   - Add the fonts inside `<head>` (recommended):
     ```html
     <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
     ```
3. `restart ox_inventory` (or restart the server). Clear your FiveM cache if the old look sticks.

The `fxmanifest.lua` is only there so the package is a valid resource: you don't need to `ensure noname_inventory_theme`, everything runs from ox_inventory once the files are copied.

Leave the `<script ...index-XXXXXXXX.js>` line as it is. Keep the old CSS file if you want an easy way back.

## Language (search bar)

The search bar and filter tooltips follow the `lang` of `index.html`:
`<html lang="en">` = English, `<html lang="fr">` = French. Texts are at the top of `noname-extras.js` if you want to change them.

## Customize

Everything is in `:root` at the top of `noname-inventory.css`, and in the second `:root` of the **"GLOW 2027" layer** at the end of the file (that layer wins):

| Variable | What it does |
|---|---|
| `--nn-accent`, `--nn-accent-rgb` | Main color |
| `--nn-accent-2`, `--nn-accent-2-rgb` | Second color (storage side, gradients) |
| `--nn-panel`, `--nn-surface` | Panel and slot background |
| `--nn-slot-size`, `--nn-gap` | Slot size and spacing (in vh, scales with resolution) |
| `--nn-columns`, `--nn-rows` | Columns and visible rows before scrolling |
| `--nn-qty`, `--nn-cap-player`, `--nn-cap-other` | Small texts (amount label, panel captions) |

Example — red theme (put it at the very end of the CSS):
```css
:root { --nn-accent: #ff4d6d; --nn-accent-rgb: 255, 77, 109; --nn-accent-2: #c9184a; --nn-accent-2-rgb: 201, 24, 74; }
```

Want the calmer look without the glow? Delete everything after the line `v6 "GLOW 2027" layer`.

## Item category colors

Each item gets its color from its image name (e.g. `WEAPON_*` = weapon). Colors are the `--nn-cat-*` variables. To add your own item, append a rule at the end of the CSS:

```css
.inventory-slot[style*="/my_item." i] { --c-rgb: var(--nn-cat-tool); }
```

For the filters, add the item name to the matching `keys` list at the top of `noname-extras.js`.
Any item not matched uses the main accent color.

## Compatibility

- ox_inventory 2.x (tested on 2.44.1)
- ESX / QBCore / QBox / standalone (the theme is UI only)
- Builds with extra buttons (Rename, "drop to use" zone) are styled too

## License

Free to use and modify. ox_inventory belongs to Overextended (GPL-3.0); this package ships none of its code.

Made by **NoName Scripts** — nonamescripts.com

---

<div align="center">

### Like it? Check out our premium scripts

[**WeaponCraft**](https://nonamescripts.com/scripts/weaponcraft) · [**Gear**](https://nonamescripts.com/scripts/gear) · [**MDT**](https://nonamescripts.com/scripts/mdt) · [**Police Job**](https://nonamescripts.com/scripts/police-job) · [**Dispatch**](https://nonamescripts.com/scripts/dispatch) · [**Radar**](https://nonamescripts.com/scripts/radar) · [**Garage**](https://nonamescripts.com/scripts/garage) · [**ID Card**](https://nonamescripts.com/scripts/id-card) · [**Phone**](https://nonamescripts.com/scripts/phone) · [**Multichar**](https://nonamescripts.com/scripts/multichar) · [**Clothing**](https://nonamescripts.com/scripts/clothing)

Free too: [**NoName HUD**](https://github.com/NoNameScriptsFiveM/noname-hud) · [**NoName Car HUD**](https://github.com/NoNameScriptsFiveM/noname-vehiclehud) · [**NoName Loading Screen**](https://github.com/NoNameScriptsFiveM/noname-loadscreen) · [**NoName Dev Menu**](https://github.com/NoNameScriptsFiveM/noname-dev) · [**NoName Doorlock**](https://github.com/NoNameScriptsFiveM/noname-doorlock) · [**NoName Driving School**](https://github.com/NoNameScriptsFiveM/noname-drivingschool)

⭐ If this helped your server, leave a star — it really helps!

Made by [**NoName Scripts**](https://nonamescripts.com)

</div>
