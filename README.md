# bargsteen.com

Kasper Bargsteen's personal site. Astro, static output, deployed to GitHub Pages from `master`.

```
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # type-check + build to dist/
```

- Front page: `src/pages/index.astro`
- Posts: `src/content/posts/*.md` (`draft: true` keeps a post unpublished)
- Static files served verbatim (images, `sdu/`, `CNAME`, `robots.txt`): `public/`
