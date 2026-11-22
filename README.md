# noizy-lab-website

Run `python _tools/preview.py` from the checkout and open `http://localhost:8765/`.
The preview serves only the listed portfolio assets. When adding photographs,
add their web exports to the preview list. Keep original files outside the site.

Before a release:

- Inspect the exported images for faces, readable registration plates, GPS,
  creator names, and embedded thumbnails. Preserve their display color profiles.
- Review the staged files and the author identity for the next commit.
- Test section links, static gallery photos, and the film links with
  JavaScript disabled. Check that normal browsing makes only same-origin
  resource requests and produces no Content Security Policy violations.
- Confirm the intended publishing branch, custom domain, and HTTPS settings.
  The preview server's response headers apply only on localhost. The CSP and
  referrer policy in the HTML travel with the page to GitHub Pages.
