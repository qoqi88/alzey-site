# ALZEY website

Static website for شركة الزي المتخصص للصناعة (Specialized Uniform Company for Industry).
Plain HTML, CSS and JavaScript. No build step, no framework.

## Folder layout

```
index.html      All page content (Arabic text, with English in data-en="..." attributes)
css/style.css   All styling
js/main.js      Scroll effects, swipe cards, factory tour, language switch, quick-access button
images/         Photos and logo
fonts/          Arabic font files
```

## Open it in VS Code

1. File > Open Folder, and choose this `alzey-site` folder.
2. Install the "Live Server" extension, right-click `index.html`, and choose "Open with Live Server".
   (Opening index.html straight from disk also works, but the Arabic font may not load until it is served.)

## Edit text

Every piece of text sits in `index.html`. The Arabic is the element's text and the English is in its
`data-en` attribute, for example:

```html
<h3 data-en="Our vision">رؤيتنا</h3>
```

Change both when you edit a line.

## Put it online (Cloudflare Pages, free)

1. Sign in at dash.cloudflare.com > Workers & Pages > Create > Pages > Upload assets.
2. Upload this whole folder. No build command is needed. (Netlify works the same way: drag the folder onto app.netlify.com/drop.)
3. Under Custom domains, add your domain.

## Link previews and Google

- `images/share.jpg` is the picture shown when the link is shared (WhatsApp, X, LinkedIn).
  The preview tags in `index.html` assume the site lives at **https://www.alzey.com.sa/**. If the domain is
  different, search index.html, robots.txt and sitemap.xml for `www.alzey.com.sa/` and replace it.
- `robots.txt` and `sitemap.xml` help Google find the site.
- After the site is live:
  1. Go to search.google.com/search-console, add the domain, and verify it (Cloudflare can add the DNS record for you).
  2. Under Sitemaps, submit `sitemap.xml`.
  3. Create a free profile at business.google.com for the factory and the Riyadh office, with the website link.
- Test the link preview at opengraph.xyz once the site is online.

## WhatsApp

The WhatsApp buttons open a chat with +966 55 966 4104 and a ready greeting.
To change the number, search index.html for `wa.me/966559664104`.


## Product images

The four product images (`images/prod-*.svg`) are original drawings made for this site (uniforms and gear only, no people). They can be edited in any vector editor.
