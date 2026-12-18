# Magical Mountain Resorts: website refresh

This is a static, responsive build of the approved 8-page design concept (*MMR_Website_Rebranding_Preview.pdf*). It uses the client's photography and copy. To preview it, open `index.html` in a browser. No build step is needed.

## Pages

| File | PDF pages | Contents |
|---|---|---|
| `index.html` | 1–2 | Refreshed homepage: hero, two paths (Tiny Home & RV Living / Magical Stays), nature, storybook stays, welcome from Mary Shannon |
| `tiny-home-living.html` | 3–6 | **New page and nav tab.** Intro, $750 price band, three living options, homesite gallery (creek and upper sites), amenities, community photo gallery, steps, FAQ, tour request form |
| `magical-stays.html` | 7–8 | Stays hero, featured and additional cottages, Sugar Shack, RV slips and tent sites, resort guide, "stay a little longer" call to action |

Shared files: `assets/css/styles.css`, `assets/js/main.js` (mobile menu, photo lightbox, scroll reveal, tour form), and `assets/img/` (web-optimized photos, logo and favicon).

## Existing booking is preserved

Every rental card links to that rental's **existing** booking page on magicalmountainresorts.com: The Caretaker's Cabin, The MidKnight Bus, Alice's Queen Cottage, Alice's White Bunny Cottage, Snow White's Cottage, Candy Cabin, Sugar Shack, the five RV slips and the four tent sites. These pages also keep the existing navigation targets: RV Sites, Our Story, Resort Guide, Contact, Gift Card and Blog. The refresh does not change any booking page.

## Moving it into the WordPress site

1. **Pages:** Create a WordPress page `Tiny Home Living` (slug `/tiny-home-living/`). Rebuild the homepage and `/magical-stays/` from these layouts, either in the site's page builder or as a custom page template using this HTML and CSS. Upload `assets/img/*` to the Media Library and update the image paths.
2. **Menu:** In Appearance → Menus, add **Tiny Home Living** after Home.
3. **Links:** Once the pages are live, the internal links (`index.html`, `magical-stays.html`, `tiny-home-living.html`) become `/`, `/magical-stays/` and `/tiny-home-living/`.
4. **Tour form:** The static version opens the visitor's email app with the request filled in, addressed to magicalmountainresorts@gmail.com. On WordPress, replace it with the site's form plugin (for example WPForms or Contact Form 7). Keep the same fields so submissions go straight to the inbox.
5. **Fonts:** Playfair Display (headings) and Lato (body) come from Google Fonts, matching the PDF.

## To confirm with the client

- Sugar Shack, the RV slip and tent site cards, the homesite gallery captions, and the community photo gallery are additions beyond the PDF. They use the photos the client supplied, and the extra stays keep their booking pages reachable.
- Sugar Shack description: "A sweet, pastel candy-trimmed cabin with a sunny porch." This line was written for the build; the client should approve or replace it.
- The homesite photos were matched to Creek #1, Creek #2, Upper #1 and Upper #2 by comparing them with the earlier labeled photos. Please confirm each one is correct. The RV slip card uses the Creek Site #1 photo.
- The tour form's recipient email.
