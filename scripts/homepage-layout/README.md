# Amalfi homepage layout

The live site uses Astro. The repository root contains an older static site.
Run `wrangler deploy` from this directory to update only the homepage stylesheet Worker.
It fetches the original CSS through the amalfimedia binding and appends layout.css.

If Astro generates a new stylesheet name, check the selectors and update the route in wrangler.toml.
To revert, remove only the amalfi-home-layout stylesheet route. The existing wildcard route serves the original stylesheet.

The final CSS block checks for locally installed Loew Next while the three hosted font files are unavailable. Remove that block once the licensed Regular, Medium and Bold webfonts are restored. The contact heading uses ::first-letter for the capital R.

Check the story headline, service cards, group photo and contact heading on mobile and desktop after deployment.
