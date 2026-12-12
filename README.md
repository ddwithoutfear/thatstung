# ThatStung! — Static Site (GitHub Pages)

Personal site for **Kyle Johnson** / pen name **Norman Clature** (ZomBee, xxburningflagxx).

## Pages

| Page | Purpose |
|------|---------|
| `index.html` | News / main — posts brought over from the old ThatStung archive |
| `about.html` | Bio, logo slot, pen name (clickable), all social links |
| `art.html` | Highlighted art pieces + link to full DeviantArt gallery |
| `writing.html` | Stories, essays, screenplays, non-fiction, reviews |
| `fakenews.html` | Fake News series — YouTube embeds / playlist |
| `events.html` | Event history gallery (concerts promoted) |
| `liveshows.html` | Highlighted live shows + playlist links |
| `music.html` | Discography, tracklists, bonus tracks |
| `shop.html` | Coming Soon |
| `posts/` | Individual news / archive posts |

## Changes from previous version

- Pen name **Richard Cranium** fully replaced with **Norman Clature**
- New sections: Fake News, Event History, Live Shows, Music, Shop
- About page has logo placeholder + clickable pen name + social grid
- News page includes migrated post titles from the original site
- Writing page populated with essay / story / screenplay / non-fiction descriptions from the old Writings page

## How to customize

1. **Logo** — Replace the circle on `about.html` with your logo image.
2. **Art** — Put files in `art/` and swap the placeholder divs for `<img>` tags.
3. **Fake News / Live Shows** — Paste YouTube embed iframes or update the playlist URLs.
4. **Events** — Add flyer/photo images and captions.
5. **Music** — Edit the album blocks with real titles, years, and tracklists. Link bonus tracks or external players.
6. **Posts** — Paste full text into the files under `posts/`.

## Host on GitHub Pages

1. Create a repo and push this folder to the root (or `docs/`).
2. Settings → Pages → Deploy from branch → `main` / root.
3. Optional: point `thatstung.com` at the Pages URL (see GitHub custom domain docs).

`.nojekyll` is included so GitHub serves the files as plain static HTML.