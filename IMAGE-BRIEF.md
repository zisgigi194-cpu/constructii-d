# Image brief for constructii-exm

You are an image agent. Your job is to **generate 15 photos and save them as files** in this project.
Do not edit any code. The developer connects the files to the pages afterwards.

The site belongs to a Romanian construction company that does everything: structure, roofs,
installations, finishes, and both large and small jobs, for private clients and companies.
The look is **documentary and serious**: real building sites, real materials. It should not look like
luxury real estate, and it should not look like a stock photo.

---

## 1. Where to save files

Save everything under `public/images/` in the project root (the folder that holds `package.json`).
Create the folders if they don't exist.

```
public/images/
  hero/        hero-site.jpg
  services/    s01-structura.jpg … s05-montaj.jpg
  audience/    p01-rezidential.jpg, p02-companii.jpg
  projects/    w01-casa-corbeanca.jpg … w06-bloc-otopeni.jpg
  og/          og-default.jpg              (optional)
```

Use exactly these filenames: lowercase, no diacritics, no spaces.

## 2. Technical rules (all images)

- Format: **JPG**, sRGB, quality around 85. Next.js makes AVIF/WebP from it automatically.
- Size: the **exact pixel size** given in each entry. If your generator can't produce it, generate a
  larger image in the same ratio and crop or resize it down. Never stretch an image.
- File weight: aim for **under 600 KB** each (hero can be up to 900 KB).
- No text, no watermarks, no logos, no brand names on vans, helmets, signs or packaging.
- No visible faces turned to the camera, except image P01. Workers seen from behind, from the side, or
  only as hands are ideal.
- No AI artifacts: check hands (5 fingers), rebar that ends nowhere, warped windows,
  scaffolding that floats, ladders that make no sense. Regenerate anything that fails.

## 3. Shared style (use as the base of every prompt)

> documentary photograph of **[SUBJECT]**, real Romanian construction site, overcast daylight or soft
> side light, natural muted colors, concrete, steel and timber textures, shot on 35mm, eye level,
> shallow depth of field, realistic, slightly desaturated, no text, no logos, no posed smiling workers

**Negative prompt** (if your tool supports one):
`text, watermark, logo, signage, cartoon, 3d render, CGI, HDR, oversaturated, glossy, stock photo smile, thumbs up, perfect symmetry, fisheye, lens flare, deformed hands, extra fingers`

**Color grade:** neutral to slightly warm-grey. Shadows should sit close to near-black `#121211`, light
areas close to warm concrete `#e3e0d8`. A small touch of safety yellow (`#ffbe0b`) is welcome when it
appears naturally (a level, a helmet, a strap), but at most one accent per image.
Avoid blue-teal "cinematic" grading and bright blue skies. Overcast is the default.

**Setting cues for Romania:** BCA or ceramic blocks (Porotherm-type), cast-in-place concrete,
timber roof frames, ETICS polystyrene façades, suburban Ilfov houses with low-pitched roofs, flat
Wallachian plain, poplars or birches in the distance. No palm trees, no US-style timber-frame houses,
no American flags or outlets.

---

## 4. The images

### HERO

**`hero/hero-site.jpg`**: 1800 × 2400 px (3:4 portrait)
Where: right half of the home page's first screen on desktop. On mobile it fills the screen behind the
headline at 45% opacity, so it must read well when dimmed.
Subject: a house under construction in the Ilfov suburbs. The reinforced-concrete frame is finished
(columns, beams and slab of the ground floor plus the upper floor), scaffolding is on one side, there are
partly built masonry walls, the sky is overcast, and the light is diffuse.
Composition: the building fills the middle and lower two-thirds, with calm grey sky in the top third.
Keep the main subject **centered horizontally**, because the edges get cropped on different screens.
Prompt subject: `a two-storey house under construction in a Romanian suburb, finished reinforced concrete frame, scaffolding on one side, partial ceramic block walls, overcast sky, diffuse light, seen from slightly below at street level`

### SERVICES (5 images, one per service group)

All are **1600 × 2000 px (4:5)**. On mobile the same file is shown cropped to **16:10**, so keep the
main subject inside the **middle 50% band vertically**. Close-ups of the trade, with materials in the
foreground.

| File | Group | Subject |
|---|---|---|
| `services/s01-structura.jpg` | A · Structure | Rebar cages and timber formwork for columns and a slab, morning light, tie wire visible, a worker's gloved hands tying rebar (no face) |
| `services/s02-anvelopa.jpg` | B · Envelope & exterior | A façade being insulated with white EPS polystyrene boards and mesh, scaffolding in front, overcast sky |
| `services/s03-instalatii.jpg` | C · Installations | Electrical conduits and PEX water pipes routed in chases on a masonry wall before plastering, junction boxes, a spirit level |
| `services/s04-finisaje.jpg` | D · Interior & finishes | Large-format grey porcelain tile (120×60) being laid, close-up on the grout joint and tile spacers, a rubber mallet |
| `services/s05-montaj.jpg` | E · Installation & details | Close-up of hands fitting an oak skirting board next to a newly mounted interior door frame, a fine dust of sawdust |

### FOR WHOM (2 images)

Both are **1600 × 1200 px (4:3)**.

**`audience/p01-rezidential.jpg`** (private clients)
A family of three (two adults and a child) **seen from behind or three-quarters**, walking toward their
newly finished modern single-family house. Clear day, natural and unposed. Freshly laid pavement and a
young lawn. Faces should not be the focus.

**`audience/p02-companii.jpg`** (companies)
A site manager with a white helmet and a tablet, **seen from the side**, inside a steel-frame warehouse
under construction. Steel columns and trusses, a concrete floor, light coming through the open side
walls, and a scissor lift in the background.

### PROJECTS (6 images, finished work)

All are **1600 × 2000 px (4:5)**. Show finished work with no people in the frame.

| File | Project | Subject |
|---|---|---|
| `projects/w01-casa-corbeanca.jpg` | Turnkey P+1 house, Corbeanca, 186 m² | Finished modern two-storey house, white render with vertical timber cladding accents, anthracite window frames, soft dusk/sunset light, a young garden |
| `projects/w02-hala-chiajna.jpg` | Logistics warehouse, Chiajna, 2,400 m² | Interior of an empty finished steel warehouse, glossy polished concrete floor reflecting light, side light from high windows, long perspective |
| `projects/w03-apartament-floreasca.jpg` | Apartment renovation, Floreasca, 72 m² | Renovated living room in an older Bucharest apartment block, oak parquet floor, white walls, simple furniture, natural window light |
| `projects/w04-birouri-pipera.jpg` | Office fit-out, Pipera, 640 m² | Open-plan office, plasterboard ceiling with linear LED lighting, carpet tiles, glass meeting room, empty, daylight |
| `projects/w05-baie-titan.jpg` | Full bathroom, Titan, 5.8 m² | Small finished bathroom, large-format grey porcelain tiles floor to ceiling, walk-in shower with a glass panel, wall-hung WC, matte black fittings |
| `projects/w06-bloc-otopeni.jpg` | P+4 apartment block, Otopeni, 3,100 m² | A five-storey residential block under construction, concrete structure, a tower crane above it, overcast, seen from across the street |

### OPTIONAL

**`og/og-default.jpg`**: 1200 × 630 px (1.91:1)
This is the link preview for social media. Use a wide crop of a building site in the same style as the
hero, with **empty calm space on the left 40%** where the developer may overlay the logo later. No text.

---

## 5. Checklist before you finish

- [ ] 14 required files (plus the optional OG image) exist at the exact paths above
- [ ] Every image has the exact pixel size from its entry
- [ ] No text, logos or watermarks; hands and structures look physically correct
- [ ] The set looks like **one photographer on one overcast week**: consistent grade and light
- [ ] Write a short `public/images/CREDITS.md` that lists each file, the tool or model used, and the
      final prompt, so images can be regenerated or swapped later

> Note for the site owner: the Projects and For whom images are AI-made stand-ins. Replace them with
> real photos of the company's own work before the site goes live, because showing generated "finished
> projects" as real work would mislead clients.
