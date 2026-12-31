# brwnlilmonke - Portfolio Website

A dark navy + orange animated portfolio site with liquid-glass UI, iOS-style spring animations, auto-floating photos, 3D buttons, dynamic project filters, and responsive layout.

## Files

- `index.html` — Main website structure
- `styles.css` — Dark navy/orange theme, glass UI, animations, responsive design
- `app.js` — Dynamic services, portfolio projects, filters, floating-photo loader, scroll animations, counter animation
- `assets/` — Put your floating photos here (see below)

## How to run locally

1. Open the folder.
2. Double-click `index.html`.

For better local testing, use VS Code Live Server:

1. Open the folder in VS Code.
2. Install the Live Server extension.
3. Right-click `index.html` → `Open with Live Server`.

## Adding your floating photos (hero card)

Drop image files straight into the `assets` folder, named exactly:

```
photo1.jpg   (or .jpeg / .png / .webp)
photo2.jpg
photo3.jpg
...
photo8.jpg
```

You don't need all 8 — add as many as you like (1 to 8), any supported
extension. The site automatically detects whichever ones exist, shows a
loading-bar animation while they load, then displays them full-bleed —
whichever photo is showing always fills the entire square card
edge-to-edge, so there's never any empty space around it.

Every load is shuffled: which photo starts featured and the order the
rotation visits the rest are randomized, and each photo gets its own
slow, independent zoom (a subtle cinematic Ken Burns drift) so nothing
ever looks synced between refreshes. Every 5 seconds, the site
crossfades smoothly to the next photo in the shuffled order. Over one
full cycle, every photo gets its turn.

If the folder is empty, the card shows a friendly hint instead of
staying blank.

## Project pagination

Projects show 10 per page. Category filters still work as before —
picking a category resets to page 1 of that category's results. Edit
`PROJECTS_PER_PAGE` at the top of `app.js` to change the page size.

## Mobile & tablet

The layout is fully responsive (phone, tablet, and desktop breakpoints)
with touch-friendly tap targets throughout — since most visitors will
be on a phone, this was specifically tested at common phone/tablet
widths to rule out horizontal scrolling or cramped buttons.

## How to edit portfolio items

Open `app.js` and edit the `projects` array. Each project has:

```js
{ no: 1, title: "Project Title", category: "NSUCEC", url: "https://example.com" }
```

Categories currently used: `NSUCEC`, `Gamewave`, `Cybernauts`, `Interviews`, `NSUTTO`, `Other`, `Brewed Harmony`, `Samim’s Tutorial`, `Maani`, `Personal`. Adding a new category name here also requires a matching filter button in `index.html` (`.filter-bar`).

## Editing the client marquee

Open `index.html` and find `.marquee-track` — it's a duplicated list of `<span>` names so the scroll loops seamlessly. Add/remove a name in both halves of the list to keep it smooth.

## Deploy

You can deploy this static website on Netlify, Vercel, GitHub Pages, or any normal hosting.
