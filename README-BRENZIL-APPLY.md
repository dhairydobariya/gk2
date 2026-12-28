# BRENZIL visual foundation — apply to `dev`

This is the first implementation slice of the BRENZIL redesign. It replaces the shared brand shell and homepage visual direction while keeping the existing React/Vite setup and static content architecture.

## Files included

- `index.html` — BRENZIL metadata, font loading, favicon, organization identity and social preview metadata.
- `src/App.jsx` — keeps the public routes, removes the distributor routes, and applies the shared BRENZIL shell.
- `src/components/Header.jsx` — new responsive navigation and mobile menu.
- `src/components/Footer.jsx` — new BRENZIL footer.
- `src/pages/Home.jsx` — new immersive homepage concept.
- `src/index.css` — brand tokens, responsive layout, interaction and motion system.
- `public/brenzil-mark.svg` — geometric mark used for favicon and motion visuals.
- `public/brenzil-logo.png` — cropped transparent version of the supplied BRENZIL logo PDF.
- `public/og-image-brenzil.png` — new 1200 × 630 social sharing image.

No backend, database, new npm dependency, product data, or admin CRUD functionality is introduced.

## Apply on Windows

1. Make sure your local repository is on `dev` and clean:

   ```powershell
   git switch dev
   git status
   git pull origin dev
   ```

2. Extract this ZIP into the repository root, preserving the `src` and `public` folders. Allow the included files to replace the matching files.

3. Review the changed-file list:

   ```powershell
   git status --short
   ```

4. Build and preview:

   ```powershell
   npm run build
   npm run dev
   ```

5. When the result is approved, commit and push only to `dev`:

   ```powershell
   git add index.html src/App.jsx src/components/Header.jsx src/components/Footer.jsx src/pages/Home.jsx src/index.css public/brenzil-mark.svg public/brenzil-logo.png public/og-image-brenzil.png
   git commit -m "feat: introduce BRENZIL immersive visual foundation"
   git push origin dev
   ```

`main`, `backup/pre-brenzil-redesign`, and `release` are not changed by this bundle.

## Important notes

- The canonical website URL remains `https://gk2switchgear.com/` until a replacement domain is confirmed.
- The current phone number, email and physical address were retained from the existing project; verify them before public launch.
- The homepage copy is intentionally brand-led and provisional. It avoids unverified performance, certification or manufacturing statistics.
- The other inner pages are still on their existing layouts and are the next redesign implementation pass. The shared header/footer and global visual foundation are already prepared for them.
- The provided PDF logo is used as the exact BRENZIL wordmark. The SVG mark is a simplified graphic for the favicon and decorative motion elements.
