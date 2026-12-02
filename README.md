# DPrintz Designs — portfolio website

Built with [Astro](https://astro.build). Hosted on Netlify. Domain: dprintzdesigns.com.

## Where things live

| What you want to change | File |
| --- | --- |
| Your name, headline, email, social links | `src/data/site.json` |
| About page text | `src/data/about.md` |
| Colors, fonts, page width | top of `src/styles/global.css` |
| Projects | `src/content/works/` (one folder per project) |

## Adding a project

1. Copy one of the folders in `src/content/works/`, for example `between-garden-and-sky`.
2. Rename the copy. The folder name becomes the web address, so use lowercase and dashes:
   `riverside-studio` becomes `dprintzdesigns.com/projects/riverside-studio/`.
3. Put your photos in the folder. Replace `cover.jpg` and the `image-1.jpg`… files.
4. Open `index.md` and edit the text between the `---` lines (title, year, location, etc.)
   and the description below them.
5. The project appears automatically on the Works page, newest year first.
   Set `featured: true` to also show it on the home page. Set `draft: true` to hide it.

Delete the three `placeholder-…` folders once you have real projects.

Once the site is on GitHub + Netlify, you can do all of this from a web editor at
`dprintzdesigns.com/admin` instead (see below).

## Website editor (/admin)

Uses [Decap CMS](https://decapcms.org). You log in with your GitHub account.
One-time setup:

1. On GitHub: Settings → Developer settings → OAuth Apps → New OAuth App.
   Homepage URL `https://dprintzdesigns.com`, callback URL `https://api.netlify.com/auth/done`.
   Copy the Client ID and generate a Client secret.
2. On Netlify: your project → Project configuration → Access & security → OAuth →
   Install provider → GitHub, and paste the Client ID and secret.

Then visit `/admin`, click "Login with GitHub", and edit works, pages and settings.
Each Publish saves to GitHub and Netlify rebuilds the site in about a minute.

## Running it on a computer (optional)

Needs Node.js 22.

```
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # makes the finished site in the dist/ folder
```
