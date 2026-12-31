# For Tanmayta, 2027
Run: `npm install`, then `npm run dev`. Build: `npm run build`.

Photos: add `public/assets/photos/photo-01.jpg` to `photo-08.jpg` (portrait, about 1200px tall, under 300 KB). Until then each shows its letter. Adjust cropping with `pos` in `src/data/wishes.js`.

Music: add a licensed instrumental as `public/assets/music/theme.mp3` (check the licence on the site you download from). Sound effects are generated in code.

Deploy: push to the `main` branch of a GitHub repo, then Settings > Pages > Source: GitHub Actions. Re-run the workflow if the first run failed. Site: https://USERNAME.github.io/REPOSITORY-NAME/
Note: a GitHub Pages site is public, including the photos.
