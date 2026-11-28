-- Convert legacy IMAGE banners into HTML that embeds the image
UPDATE "Banner"
SET
  "html" = CASE
    WHEN COALESCE(TRIM("html"), '') = '' AND COALESCE(TRIM("imageUrl"), '') <> '' THEN
      '<img class="banner-fill" src="' || "imageUrl" || '" alt="' ||
      REPLACE(COALESCE("alt", ''), '"', '&quot;') ||
      '" />'
    ELSE "html"
  END,
  "css" = CASE
    WHEN COALESCE(TRIM("html"), '') = '' AND COALESCE(TRIM("imageUrl"), '') <> ''
      AND COALESCE(TRIM("css"), '') = '' THEN
      '.banner-fill { width: 100%; height: 100%; object-fit: cover; display: block; }'
    ELSE "css"
  END
WHERE "kind" = 'IMAGE';

-- AlterTable
ALTER TABLE "Banner" DROP COLUMN "kind";
