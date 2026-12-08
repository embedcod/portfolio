# How to update your portfolio

Your site looks and is laid out the same as before, but adding things is now much easier. **All your content lives in four files in the `data/` folder.** Edit one of them and every page that uses it updates by itself. You no longer copy whole HTML pages or fix the slider maths by hand.

| I want to… | Edit this |
|---|---|
| Add a new project | `data/projects.js` + upload its photos |
| Add a new job, promotion, award, degree or certification | `data/milestones.js` |
| Change my email, phone, bio, tagline or resume link | `data/profile.js` |
| Add or change skills | `data/skills.js` |
| Change the Leadership numbers, text or award | `leadership.html` (plain text, marked with a comment) |

---

## How the site is organised

```
index.html          Home (profile + auto-scrolling project slider)
projects.html       All projects
project.html        ONE page that shows any project, e.g. project.html?id=openhap
skills.html
leadership.html
resume.html         Resume + recommendation buttons + Career Milestones timeline
contact.html
404.html            Shown when someone opens a broken link

data/               ← YOUR CONTENT. Normally the only folder you edit.
  profile.js
  projects.js
  milestones.js
  skills.js

assets/
  css/style.css     All styling for every page (colours at the top)
  js/main.js        Builds the pages from /data. You don't need to edit it.
  img/about/        Your photo, award photos, resume picture
  img/icons/        LinkedIn / WhatsApp / Gmail / GitHub / phone icons
  img/projects/     One folder per project, named after the project's id

projects/           Your OLD project addresses (projects/openhap.html, …).
                    They forward visitors to the new pages so any links you've
                    already shared still work. Leave them alone.

tools/optimize_images.py   Optional photo shrinker (step 1 below)
```

---

## Add a new project

Example: a smart water meter whose page will be `project.html?id=smart-water-meter`.

### 1. Prepare the photos

Choose one **cover** photo (used on the Home slider and the Projects page) and as many gallery photos as you like for "Project Visuals".

Phone photos are often 3–10 MB each. Some of your old ones were over 20 MB, which made the site slow on mobile data. If you have Python, shrink them first:

```bash
pip install pillow
python tools/optimize_images.py  ~/Desktop/water-meter-photos  assets/img/projects/smart-water-meter
```

This makes small `.webp` copies with clean names (`Water Meter Front.jpg` becomes `water-meter-front.webp`). Rename the one you want as the cover to `cover.webp`.

No Python? Upload the photos as they are, but **rename them first**: lowercase, no spaces (`water-meter-front.jpg`, not `Water Meter Front.JPG`). GitHub Pages treats `Photo.JPG` and `photo.jpg` as different files.

### 2. Upload the photos

Put them in a new folder: `assets/img/projects/smart-water-meter/`.

On github.com, open `assets/img/projects` → **Add file** → **Upload files**, then drag in the whole folder from your computer.

### 3. Add the project to `data/projects.js`

Open `data/projects.js` (on GitHub, click the pencil ✏️). The top of the file has a **TEMPLATE**. Copy it, scroll to the bottom of the list, and paste it **just above** this line:

```js
  // ↑ Paste your next project here, just above this line.
];
```

Fill it in:

```js
  {
    id: "smart-water-meter",
    name: "Smart Water Meter Solution",
    shortName: "Smart Water Meter",
    showOnHome: true,
    cover: "assets/img/projects/smart-water-meter/cover.webp",
    teaser: "Prepaid smart water meter with LoRaWAN telemetry.",
    summary: "A prepaid smart water meter with LoRaWAN telemetry and a tamper-detecting valve controller, built for county water utilities.",
    title: "Smart Water Meter: Prepaid LoRaWAN Metering Solution",
    story: [
      "First paragraph about the problem and the system.",
      "Second paragraph about the engineering. Write **bold** like this and [links](https://example.com) like this.",
    ],
    specs: [
      ["System Type", "Smart Utility Meter"],
      ["Connectivity", "LoRaWAN / BLE"],
      ["My Role", "Lead Design Engineer"],
      ["Timeline", "Prototype to DFM"],
    ],
    gallery: [
      ["assets/img/projects/smart-water-meter/pcb-front.webp", "Multilayer PCB layout designed in KiCad."],
      ["assets/img/projects/smart-water-meter/field-install.webp", "Installation at a customer premises."],
    ],
    links: [],
  },

  // ↑ Paste your next project here, just above this line.
];
```

**Where each field shows up**

| Field | Where you'll see it |
|---|---|
| `id` | The page address: `project.html?id=smart-water-meter`. Lowercase and dashes only, and it must be unique. Use the same name for the photo folder. |
| `shortName` + `teaser` | The card in the **Home page slider** |
| `name` + `summary` | The card on the **Projects page** |
| `cover` | The picture on both of those cards |
| `title` | The big heading on the project's own page |
| `story` | The paragraphs under that heading. One `"…",` per paragraph. |
| `specs` | The row of boxes under the story (System Type, Connectivity…). Add or remove rows freely. |
| `gallery` | "Project Visuals". Each line is `["image path", "caption"],` and visitors can click any image to see it full screen. |
| `links` | Optional buttons, e.g. `[["Watch the demo", "https://youtube.com/…"]]` |
| `showOnHome` | `false` keeps it off the Home slider (it still appears on the Projects page) |

### 4. Save

Click **Commit changes**. GitHub Pages updates in about a minute. The new project will:

- appear **first** in the Home page slider (the slider shows newest first, and its speed adjusts to the number of projects automatically);
- appear **last** on the Projects page, numbered PROJECT 09 (the Projects page keeps the order of the file, oldest first, as you had it);
- get its own page with Previous / Next links to its neighbours.

### Reorder, hide or remove a project

- **Change the order:** cut a whole `{ … },` block and paste it somewhere else in the list.
- **Hide it from the Home slider:** set `showOnHome: false`.
- **Remove it completely:** delete its `{ … },` block.

---

## Add a career milestone

Milestones appear in the **Career Milestones** timeline on the Resume page. Open `data/milestones.js`, copy the TEMPLATE at the top, and paste it **directly under `window.MILESTONES = [`**, because the newest goes first.

`type` sets the label and dot colour: `"role"` (blue ring), `"award"` (gold), `"education"` (solid blue), `"milestone"` (for certifications, talks, launches…).

**A promotion:**

```js
window.MILESTONES = [
  {
    type: "role",
    date: "01/2027 – Present",
    title: "Lead Hardware Engineer",
    org: "Geviton Enterprises Limited",
    place: "Nairobi, Kenya",
    summary: "Lead the hardware team across all client programmes.",
    points: [
      "Manage a team of four engineers.",
      "Own DFM and certification for every product.",
    ],
    projects: ["smart-water-meter", "hewasense"],
  },
  ...
```

Remember to **close off the previous role**: change `"01/2026 – Present"` to `"01/2026 – 12/2026"`.

`projects` takes project **ids** from `data/projects.js`. They show as small clickable chips that open those projects.

**An award or certification:**

```js
  {
    type: "award",
    date: "11/2027",
    title: "Young Engineer of the Year",
    org: "Institution of Engineers of Kenya",
    place: "Nairobi, Kenya",
    summary: "Recognised for …",
    link: ["Read the announcement", "https://..."],   // optional
  },
```

For a big award you also want on the Leadership page, add it to `leadership.html` too: copy the `<section class="awards-section">` block and change the text and photos.

---

## Update your details: `data/profile.js`

- **New resume:** upload it to Google Drive, set sharing to "Anyone with the link", and paste the link into `resumeUrl`. Do the same for `recommendationUrl` if you get a new letter.
- **tagline:** the blue line that types itself out on the Home page.
- **bio:** the Home page introduction. `**MVP**` makes it bold.
- **photo:** upload a new portrait to `assets/img/about/` and point this at it. Square photos work best because it's shown in a circle.
- **email, phone, whatsapp, linkedin, github:** used by the header icons and the Contact page cards.
- **formEndpoint:** your Formspree address. Messages from the contact form go to the email on your Formspree account.

## Skills: `data/skills.js`

Each card has groups of tags. Add a skill by adding `"New skill",` to a list. Add a group with another `["Label", [ … ]],` line, or a whole card by copying a `{ … },` block.

## Leadership page: `leadership.html`

This page is plain HTML. The four numbers are just below the comment `<!-- EDIT THESE NUMBERS as they grow -->`. Keep the format `8+`, because the page counts up to that number when it scrolls into view.

---

## Preview before publishing (optional)

Because the pages read from `/data`, open them through a tiny local server instead of double-clicking:

```bash
cd path/to/portfolio
python -m http.server 8000
```

Then visit http://localhost:8000.

## If something breaks

An empty slider or project list almost always means a typo in a `data/` file:

1. **Missing comma.** Every `{ … }` block ends with `},` and every line inside it ends with `,`.
2. **A double quote inside text.** Write `\"` instead of `"`. Apostrophes like `I've` are fine.
3. **Wrong image path.** Paths are case-sensitive and must match exactly, including `.webp` or `.jpg`.
4. **Wrong id.** A milestone's `projects: [...]` must use the project's exact `id`.

To see the exact problem: open the page in Chrome, press **F12**, and look at the **Console** tab. It shows the file and line number.

## Changing colours

The colours are set once at the top of `assets/css/style.css`. `--accent: #0891b2;` is your cyan. Change it there and the whole site follows.
