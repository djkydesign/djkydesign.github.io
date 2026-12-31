# Updating the About page

The live page keeps the studio statement and the four profiles in `about.html`. This folder contains the published portraits. There are no separate JSON files to edit for this page.

Each member has one `details.team-person` block. Keep the name in the summary and the portrait's alt text identical. The profile switcher uses that alt text for the button label. Edit the biography in the same block and keep the team in reading order.

| Member | Image relative to this folder |
| --- | --- |
| Zicheng (Kai) Zhao | `team/member-01/kai.png` |
| Dingwen Wu | `team/member-05/portrait-cutout.webp` |
| Yuehui Gong | `team/member-02/portrait-cutout.webp` |
| Jiewen Hu | `team/member-03/portrait-cutout-v2.webp` |

The Kai portrait uses a white background with a separate mask, mirroring and brightness adjustment in `about.html`. The other three portraits use transparent WebP images. Check both daylight and night mode when replacing a portrait.

`assets/about-combined.js` creates the two-column index and shared profile panel. `assets/about-combined.css` controls its layout. Check all four profiles by keyboard and on a narrow touch screen before publishing.
