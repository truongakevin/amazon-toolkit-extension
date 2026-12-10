# Amazon Search Toolkit (Chrome Extension)

Enhances Amazon search listings with:

- **Deliver by date** filtering (latest acceptable delivery date)
- **Price range** filtering (min/max)
- **Must include / Exclude** word filtering on product titles
- **Sponsored result cleanup**
- **Expanded cart preview removal**
- **Inline sorting** (delivery date, review count)
- **Grid view toggle** (2 to 8 items per row, default 4)
- **Multi-page loading** from the results toolbar

## What it does

On every supported Amazon page, the extension hides the expanded cart preview that otherwise covers the right side of the page. On Amazon search pages (`/s`), it also injects an inline toolbar as soon as Amazon's result bar is available to help you clean up and organize results. It can filter cards by delivery date, hide sponsored blocks, sort product cards, and switch the results list into a continuous grid view with an adjustable number of items per row.

## Install in Chrome (macOS)

1. Open Chrome and go to `chrome://extensions`.
2. Turn on **Developer mode** (top-right).
3. Click **Load unpacked**.
4. Select this folder:
   - `path/to/amazon`
5. Pin the extension from the puzzle icon if you want quick access.

## Use it

1. Visit an Amazon search results page (example: `https://www.amazon.com/s?k=jeans`).
2. The inline toolbar appears at the top of results automatically with controls for:
   - **Pages**: Enter how many result pages to load (1–50)
   - **Deliver-by date**: Pick a cutoff date for delivery filtering
   - **Price**: Set minimum and/or maximum product price
   - **Must include**: Words every result title must contain, as whole words (`usb-c 65w`). Quote a phrase to keep it together (`"fast charge"`). Case, accents and apostrophes are ignored, so `levis` matches `Levi's`. Press Enter to apply.
   - **Exclude**: Hides any result whose title contains one of these words (`refurbished, case`), using the same matching rules.
   - **Include unknown**: Toggle to include/exclude items with no delivery estimate
   - **Apply / Reset**: Apply filters or reset to default view
   - **Sort buttons**: Reorder by delivery date, review count, or reset to original order
   - **Per row / Grid View**: Pick 2 to 8 items per row (saved, updates live), and toggle between list and grid layout
3. Click **Apply** after changing delivery filter inputs.

Changes are saved and auto-apply when results update.

## Notes

- Amazon changes markup frequently, so selectors may need occasional updates.
- Date parsing supports common English date labels and formats (`Today`, `Tomorrow`, `May 14`, `May 14 - May 16`, `May 14 - 16`). Delivery cutoffs use the last day of a range.
- Filters check every copy of a product, including repeated listings and search carousels.
- Unknown delivery dates can be included/excluded with the checkbox.

## Support

If this toolkit helps you, you can support development here:

- https://buymeacoffee.com/kevinatruong
