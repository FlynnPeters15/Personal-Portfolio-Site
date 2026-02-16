# Book cover images

Place one image per book in this folder. Use the book’s `id` from `src/data/portfolio.ts` as the filename (e.g. `b1.jpg`, `b2.png`).

Then set the optional `coverImage` field on that book in `src/data/portfolio.ts`, for example:

```ts
{
  id: "b1",
  title: "Flash Boys",
  coverImage: "b1.jpg",  // filename in this folder
  ...
}
```

Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`.
