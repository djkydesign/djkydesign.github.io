# SPO+

Website: [thespostudio.com](https://thespostudio.com)

## Current pages
- `index.html` — keyword landing page
- `projects.html` — interactive project gallery
- `project.html` — shared individual project page
- `awards.html` — awards
- `about.html` — studio and team
- `contact.html` — contact information

Shared styling and theme controls live in `assets/site.css` and `assets/site.js`.

## Working on the site
Use a local static server from the repository root. Open each page in both themes, check the 320px layout and test keyboard navigation. Mock the contact form endpoint during development.

The last snapshot containing the old About, Awards, globe and mobile experiments is `ee87882`. Work on prototypes in a separate branch so GitHub Pages does not serve them. Project hero previews under `content/projects/` are production assets.

See [project editing instructions](content/projects/README.md) and [team editing instructions](content/about/README.md).

## Publishing
GitHub Pages publishes from the `main` branch, repository root.
