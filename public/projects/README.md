# Project images

Place project images in this folder. Use descriptive filenames that match the project `id` from `src/data/portfolio.ts`.

## Image types

- **Card image** (`cardImage`): Shown on the project card in the projects grid. Recommended aspect ratio: 16:9 (aspect-video).
- **Main image** (`mainImage`): Shown at the top of the project detail page when clicked. Recommended aspect ratio: 16:9 (aspect-video).
- **Main images** (`mainImages`): Array of images shown at the top of the project detail page. Images will be displayed side-by-side in thirds (3-column grid). Use this when you want to show multiple screenshots/images.

## Example

For a project with `id: "monte-carlo"`:

```ts
{
  id: "monte-carlo",
  title: "Monte-Carlo Portfolio Risk Simulator",
  cardImage: "monte-carlo-chart.png",  // single image for card preview
  mainImages: [                        // multiple images for detail page (displayed side-by-side)
    "monte-carlo-code.png",
    "monte-carlo-output.png",
    "monte-carlo-chart.png"
  ],
  // OR use a single main image:
  // mainImage: "monte-carlo-main.png",
  ...
}
```

## Supported formats

- `.png` (recommended for screenshots)
- `.jpg` / `.jpeg`
- `.webp`
- `.gif`

## Required files for monte-carlo project

Make sure these exact filenames exist in this folder:
- `monte-carlo-chart.png` (used for both card and third image in detail)
- `monte-carlo-code.png` (first image in detail page grid)
- `monte-carlo-output.png` (second image in detail page grid)

**Important**: 
- Filenames are case-sensitive
- Use the exact filenames as specified in `src/data/portfolio.ts`
- After adding images, restart your dev server if they don't appear
