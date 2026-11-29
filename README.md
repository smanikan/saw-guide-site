# Bulk and Surface Acoustic Waves, Animated

One self-contained page: `index.html`. No build step, no server code. It only loads fonts from Google Fonts.

## GitHub Pages
1. Create a public repository, e.g. `saw-guide`.
2. Upload `index.html` and `.nojekyll` to the repository root.
3. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
4. The site appears at `https://<your-user>.github.io/saw-guide/`.

## Netlify or Cloudflare Pages
Upload this folder as a new site. No settings needed.

## Google Sites
Google Sites cannot store the file. Host it with one of the options above, then:
Pages → Add → Full page embed → paste the site URL.
If you prefer the "Embed code" tab, paste the contents of `google-sites-embed.html`
after replacing `YOUR-SITE-URL`.

## Chapter links
Sections have their own addresses: `#start` (journey map), `#ch0` … `#ch11`, `#exam` (final test). Progress and test scores are stored in the visitor's browser only, e.g. `.../saw-guide/#ch4`.
