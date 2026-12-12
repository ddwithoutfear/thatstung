# ThatStung! — Static Site (GitHub Pages ready)

Personal site for **Kyle Johnson** (ZomBee / Richard Cranium / xxburningflagxx).

Replaces the previous WordPress / thatstung.com presence with a clean, dark, multi-page static site that consolidates:

- **About** — bio & stance
- **Artwork** — gallery (with placeholders + link to DeviantArt)
- **Writing** — rants, prompts, Apis Studios notes
- **Media** — YouTube (@zezuschrist)
- **Links** — all external profiles

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Home / landing |
| `about.html` | Bio & contact |
| `art.html` | Artwork gallery |
| `writing.html` | Writing / rants index |
| `media.html` | YouTube / media |
| `links.html` | External links |
| `css/style.css` | Dark “venom” theme |
| `js/main.js` | Mobile menu helper |
| `art/` | Drop your image files here |

## How to host on GitHub Pages

1. Create a new repository on GitHub (e.g. `thatstung` or `username.github.io`).
2. Upload / push the entire contents of this folder to the **root** of the repository (or into a `docs/` folder if you prefer).
3. In the repo **Settings → Pages**:
   - Source: Deploy from a branch
   - Branch: `main` (or `master`)
   - Folder: `/ (root)` (or `/docs` if you used that)
4. Save. After a minute or two the site will be live at:
   - `https://<your-username>.github.io/<repo-name>/`  
   or  
   - `https://<your-username>.github.io/` if the repo is named `<username>.github.io`.

## Custom domain (thatstung.com)

1. In the GitHub Pages settings, add the custom domain `thatstung.com` (and optionally `www.thatstung.com`).
2. At your domain registrar / Cloudflare, create DNS records:
   - `A` records pointing to GitHub’s IPs, **or**
   - a `CNAME` for `www` pointing to `<username>.github.io`
3. Enable “Enforce HTTPS” once the certificate is issued.
4. Remove or update the old Cloudflare Page Rules / WordPress origin so traffic goes to GitHub Pages.

## Adding your own art

1. Put image files (JPG/PNG/WebP) into the `art/` folder.
2. In `art.html`, replace each `.placeholder-art` block with something like:

```html
<img src="art/your-filename.jpg" alt="Title of the piece">
```

3. Update the captions.

## Adding writing

Create individual HTML files (copy the structure of any existing page) under a `posts/` folder, then link them from `writing.html`.

## Source material scanned

- **thatstung.com** → resolved to the WordPress site “ThatStung!” (venomlaced.wordpress.com) — rants, About page, Artwork section, Apis Studios teaser.
- **DeviantArt** `xxburningflagxx` — horror portraits, “3 Faces of Fear”, recent “Mr. Rauckhorst”, etc.
- **YouTube** `@zezuschrist` — Kyle Johnson (ZomBee), concert footage (Marilyn Manson live, etc.), links back to thatstung.com.

The site deliberately keeps the original voice and aesthetic (dark, sharp, unapologetic) while being fully static and free to host.