# DPrintz Designs — portfolio website

Built with [Astro](https://astro.build). Hosted on Netlify. Domain: dprintzdesigns.com.

## Where things live

| What you want to change | File |
| --- | --- |
| Your name, headline, email, social links | `src/data/site.json` |
| About page text | `src/data/about.md` |
| Colors, fonts, page width | top of `src/styles/global.css` |
| Projects | `src/content/projects/` (one folder per project) |

## Adding a project

1. Copy one of the folders in `src/content/projects/`, for example `placeholder-lakeside-house`.
2. Rename the copy. The folder name becomes the web address, so use lowercase and dashes:
   `riverside-studio` becomes `dprintzdesigns.com/projects/riverside-studio/`.
3. Put your photos in the folder. Replace `cover.jpg` and the `image-1.jpg`… files.
4. Open `index.md` and edit the text between the `---` lines (title, year, location, etc.)
   and the description below them.
5. The project appears automatically on the Projects page, newest year first.
   Set `featured: true` to also show it on the home page. Set `draft: true` to hide it.

Delete the three `placeholder-…` folders once you have real projects.

Once the site is on GitHub + Netlify, you can do all of this from a web editor at
`dprintzdesigns.com/admin` instead (see below).

## Website editor (/admin)

Uses [Decap CMS](https://decapcms.org). It works only after:

1. This code is in a GitHub repository connected to a Netlify site.
2. In Netlify: **Site configuration → Identity → Enable Identity**.
3. Under Identity: set **Registration** to *Invite only*, then **Services → Git Gateway → Enable**.
4. **Identity → Invite users**, invite your own email, and accept the email invite.

Then visit `/admin`, log in, and edit projects, pages, and settings.

## Running it on a computer (optional)

Needs Node.js 22.

```
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # makes the finished site in the dist/ folder
```
