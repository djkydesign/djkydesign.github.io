# Project content

The homepage, project globe and detail pages use the published records in this folder. The Awards index is curated separately in `awards.html`. Check its project links when changing slugs or distinctions.

For each new project:
1. Create a folder using `INITIALS_YYMMDD_Project_Year`, such as `YG_261002_Berlin_2026`. Use short descriptive lowercase image filenames.
2. Copy its `info.json` as a template and edit the text. Keep `slug` identical to the folder name.
3. Upload web-size images into the same folder. Use their filenames in `hero.file` and `images[].file`.
4. Update `index.json` and run `python3 scripts/generate-project-sizes.py` from the repository root after changing images. Check the project page and the next project link before committing.

Coordinates are `[longitude, latitude]` and locate the project on the globe. Descriptions are an array of paragraphs. An empty collaborators array displays a dash. An empty awards array adds no awards entry. `summary` is the short sidebar introduction; `description` is the full narrative beneath the images.

An optional `introduction` on a `layout` group inserts text immediately before that image group on the project page. Use `{"title":"Section heading","paragraphs":["First paragraph","Second paragraph"]}`; keep the group's `kind` and `files` unchanged. Leaving Traces uses this before its closing plan.

For The Latent Ground (`YG_261002_Berlin_2026`), the two original uploads are preserved in `originals/`. The website uses resized JPEGs outside that subfolder. The perspective sheet is displayed in full, without cropping; the master plan retains its original proportions.

The Latent Ground collaborator names are confirmed. Image credits are optional and omitted when not supplied. The project category is currently “Landscape design”. The map coordinates are an approximate site position.
