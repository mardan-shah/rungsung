# Gemini Image Plan

This file lists the image surfaces currently used across the site and gives a complete standalone Gemini prompt for each one. Every prompt is intended to be copied directly into Gemini without needing any extra footer or category rule.

## Output Rules

- Preferred format: `webp`
- Generate at high resolution first, then crop
- Keep important subject matter away from extreme edges
- For hero assets, preserve text-safe negative space
- Keep the brand world consistent: Pakistani luxury atelier, editorial, tactile, modest, heritage-aware

## Ratio Notes

- Not every page hero in this site uses a wide hero asset.
- Use the ratio that matches the actual layout module, not the generic label "hero".
- Wide/full-bleed hero sections should use landscape ratios.
- Side-by-side hero modules with a portrait image block should use portrait ratios.
- Product images should stay portrait unless the layout is explicitly editorial landscape.

## 1. Admin-Managed Core Images

### 1.1 Home Hero

- Used in: `/`
- Managed from: admin settings `homeHeroImage`
- Layout need: desktop full-bleed hero and mobile full-bleed hero

Prompt:

```text
Create a luxury homepage hero image for a Pakistani couture atelier website.
Aspect ratio: generate at 16:10 for desktop safety, while keeping the subject centered enough to also crop cleanly to 4:5 for mobile.
Target output size: 2560x1600.

Show a serene editorial portrait of one South Asian woman wearing an elegant contemporary Pakistani couture outfit rooted in heritage craft. The clothing must feel unmistakably Pakistani, refined, and modest: no bare belly, no exposed midriff, no revealing choli styling, no deep neckline, no cleavage, no overly sheer bodice treatment. The outfit should be an ivory or blush silk ensemble with graceful drape, fine hand embroidery, restrained jewelry, and a poised, calm posture.

Place her in a softly lit architectural interior with limewashed walls, stone flooring, and diffused morning light. Compose the shot so it survives both wide desktop hero crop and tall mobile crop. Leave generous negative space around the subject so homepage copy can sit over the image without visual clutter. The image should feel premium, editorial, quiet, tactile, and emotionally composed.

Use warm ivory, blush pink, muted gold, stone, and soft walnut tones. Emphasize real textile texture, silk, organza, hand embroidery, matte stone, and plaster wall surface. Skin must look believable and natural. Fabric folds must look physically real.

Do not include text, logo, watermark, extra people, distorted hands, extra limbs, plastic-looking fabric sheen, fantasy palace styling, busy décor, heavy bridal red, harsh flash, or exaggerated glamour retouching.
```

### 1.2 Home Bespoke Image

- Used in: `/`
- Managed from: admin settings `homeBespokeImage`
- Layout need: portrait crop around `4:5`

Prompt:

```text
Create a portrait editorial image for the bespoke section of a Pakistani luxury atelier website.
Aspect ratio: 4:5 portrait.
Target output size: 2048x2560.

Show an intimate couture consultation or fitting moment inside a refined atelier. The image should focus on process, intimacy, and craft rather than retail or catalog energy. Include a South Asian woman being fitted or adjusted by an artisan, or a couture garment being held and examined during consultation. All clothing must follow refined Pakistani modest-wear conventions: no exposed midriff, no bare belly, no revealing blouse treatment, no deep cleavage, no overtly transparent bodice.

Use cinematic editorial photography with quiet luxury and strong tactile realism. Compose it for a 4:5 portrait crop with elegant framing and enough calm visual space for adjacent website copy. Use warm side light with soft shadows. Let the palette stay in ivory, tea rose, muted berry, warm beige, and antique gold. Show believable silk, organza, hand embroidery, measuring tape, and subtle atelier materials without making the frame busy.

Do not make it look like smiling commercial stock photography. Avoid crowded studio scenes, cheap showroom cues, logos, text, watermarks, plastic skin, distorted hands, or generic wedding glamour styling.
```

### 1.3 Ready-to-Wear Hero

- Used in: `/ready-to-wear`
- Managed from: admin settings `readyWearHeroImage`
- Layout need: tall portrait hero around `4:5`

Prompt:

```text
Create a ready-to-wear collection hero image for a Pakistani luxury fashion label.
Aspect ratio: 4:5 portrait.
Target output size: 2048x2560.

Show one South Asian woman in a modern ready-to-wear Pakistani silk outfit standing in a minimal architectural setting. The styling must feel elegant, premium, wearable, and modest. No bare belly, no visible midriff, no revealing Indian lehenga-choli styling, no deep cleavage, and no overly transparent blouse treatment. The silhouette should communicate contemporary Pakistani ready-to-wear rather than bridal excess.

Use premium fashion campaign photography with understated sophistication. Frame the image for a 4:5 portrait crop, using either full-body or three-quarter view, with a confident stance and a simple background that keeps the garment dominant. Use soft directional natural light that reveals fabric texture without making the garment glossy or fake. Keep the palette in ivory, dusty rose, muted mulberry, champagne, and stone.

Important: this is the hero image for the current ready-to-wear page layout, but the layout itself uses a portrait image block rather than a full-width landscape banner. Compose accordingly.

Make the raw silk, subtle threadwork, and architectural textures feel believable. Do not include text, logos, cluttered props, extra people, busy décor, plastic fabric sheen, or heavy bridal styling.
```

### 1.4 Custom Design Hero

- Used in: `/custom-design`
- Managed from: admin settings `customHeroImage`
- Layout need: wide hero with readable overlay text

Prompt:

```text
Create a bespoke custom-design hero image for a Pakistani couture atelier website.
Aspect ratio: 16:10 widescreen hero, with crop safety for a mobile 4:5 center crop.
Target output size: 2560x1600.

Show one South Asian woman in a couture Pakistani ensemble with richer embroidery, layered drape, and a sculptural but modest silhouette. The image should feel exclusive, emotional, and editorial rather than commercial. Keep the clothing strictly modest and refined: no exposed belly, no visible midriff, no revealing choli, no cleavage, no transparent bodice styling. It should read as Pakistani couture, not generic South Asian bridal styling.

Place her in a grand but understated interior that suggests private craftsmanship and exclusivity rather than palace fantasy. Compose the image as a wide hero that still survives mobile cropping. Leave clean text-safe space in the frame. Use diffused ambient light with soft depth and atmosphere. Keep the palette in rosewood, ivory, champagne, muted cranberry, and warm shadow.

Show believable silk, organza, hand embellishment, and architectural or stone/plaster surfaces. Do not include fantasy princess styling, heavy set decoration, multiple people, logos, text, watermark, plastic skin, distorted hands, or anything that makes the image feel theatrical in a cheap way.
```

### 1.5 Product Cover Image, Ready-to-Wear

- Used in: homepage product cards, `/ready-to-wear`, product detail pages, admin inventory
- Managed from: admin inventory `coverImage`

Prompt:

```text
Create a luxury e-commerce editorial product image for a Pakistani ready-to-wear fashion brand.
Aspect ratio: generate at 4:5 portrait, while keeping enough edge safety to crop into 3:4 and 2:3 without losing the garment.
Target output size: 2048x2560.

Show a single South Asian model wearing the garment in a calm architectural setting with minimal distractions. The garment must be clearly legible from neckline to hem, including embroidery placement, sleeve construction, drape, and silhouette. Styling must remain faithful to refined Pakistani modest-wear conventions: no bare belly, no visible midriff, no revealing choli styling, no deep cleavage, no overly sheer bodice. The image must feel like premium Pakistani ready-to-wear, not generic Indian festivewear or Western fashion.

Frame the shot so it survives 3:4, 4:5, and 2:3 crops. Keep the subject centered with breathing room around the garment. Use soft, even, premium natural light that reveals real fabric texture without flattening the silhouette. Keep the background neutral and elegant so the clothing remains dominant.

The image should look like premium catalog meets editorial campaign: believable, elegant, calm, tactile. Do not obstruct the garment with hands, props, or dramatic pose choices. Do not include text, logo, watermark, extra people, clutter, plastic sheen, distorted anatomy, or distracting décor.
```

### 1.6 Product Cover Image, Custom Couture

- Used in: homepage product cards, `/custom-design`, product detail pages, admin inventory
- Managed from: admin inventory `coverImage`

Prompt:

```text
Create a couture product hero image for a Pakistani bespoke fashion atelier.
Aspect ratio: generate at 4:5 portrait, with crop safety for 3:4 and 2:3 product uses.
Target output size: 2048x2560.

Show one South Asian model wearing a couture Pakistani garment in a refined editorial setting that feels intimate and exclusive. The focus must be on craftsmanship, silhouette, embroidery placement, drape, and ceremonial elegance. Keep the styling modest and aligned with refined Pakistani couture: no exposed midriff, no bare belly, no revealing choli construction, no deep cleavage, no sheer bodice treatment. The image must not drift into generic Indian lehenga-choli exposure conventions.

Compose it so the garment remains fully readable and the image works for product cards and product-page hero crops. Use soft directional light with enough depth to shape the garment while preserving textile detail. Keep the background restrained and elegant, using architectural or textile cues without distracting from the clothing.

The final result should feel luxurious, editorial, tactile, and emotionally rich, but still highly product-readable. Do not include clutter, text, logos, watermarks, heavy retouching, fantasy palace scenery, multiple people, or props that steal attention from the garment.
```

### 1.7 Product Gallery Image, Craftsmanship Detail

- Used in: product detail pages and admin gallery previews

Prompt:

```text
Create a close editorial detail image of a Pakistani luxury garment focusing on craftsmanship.
Aspect ratio: 4:5 portrait.
Target output size: 1600x2000.

Show embroidery, fabric texture, neckline finishing, sleeve treatment, handcrafted motif placement, or another tactile couture detail. The image should feel luxurious, intimate, and highly believable, with real stitch definition and soft natural light. If a body is visible, keep the clothing modest and consistent with refined Pakistani fashion. This is not an Indian choli or exposed-midriff image.

Use shallow but not extreme depth of field so the textile detail remains readable. The frame can exclude the face if that produces a stronger composition. Do not include text, logo, watermark, heavy jewelry clutter, random props, distorted textile patterns, or fake-looking thread sheen.
```

### 1.8 Product Gallery Image, Alternate Silhouette Angle

Prompt:

```text
Create an alternate-angle editorial image of the same Pakistani luxury garment, showing side profile or gentle movement so the drape, flare, and structure are visible.
Aspect ratio: 2:3 portrait.
Target output size: 1800x2700.

The shot should complement the cover image and reveal different construction information. Keep the silhouette clear, graceful, and dominant. Clothing must remain aligned with refined Pakistani modest-wear styling: no exposed midriff, no bare belly, no revealing blouse construction, no cleavage. Use a restrained background, soft natural or directional light, and believable fabric movement.

Do not include text, logo, watermark, clutter, distracting props, extra people, or dramatic motion that obscures the garment.
```

### 1.9 Product Gallery Image, Back View

Prompt:

```text
Create a refined back-view or over-shoulder editorial image of the same Pakistani garment to reveal back embroidery, closures, dupatta fall, and fabric movement.
Aspect ratio: 2:3 portrait.
Target output size: 1800x2700.

The image should remain elegant, modest, and product-focused. Keep the garment construction readable and believable, with soft lighting and strong textile realism. The styling must follow Pakistani modest-wear conventions and avoid exposed midriff or revealing blouse treatment. The atmosphere should feel premium and quiet.

Do not include text, logo, watermark, clutter, unrelated props, distorted anatomy, or theatrical set styling.
```

## 2. Static Editorial Storefront Images

## 2.1 Ready-to-Wear Campaign Insert

- Used in: `/ready-to-wear`

Prompt:

```text
Create a supporting campaign image for a Pakistani ready-to-wear collection page.
Aspect ratio: 16:9 landscape.
Target output size: 2560x1440.

Show soft movement in fabric, with a South Asian model in motion or a garment caught in a gentle turn. The feeling should communicate fluidity, polish, and quiet elegance. Clothing must remain modest and unmistakably Pakistani: no visible midriff, no bare belly, no revealing blouse styling, no deep cleavage. The image should not feel like a static product card, but it must remain tasteful and brand-aligned.

Use a wide editorial composition suitable for a landscape crop, with graceful movement and soft negative space. Light the scene with luminous natural light. Use light neutral fabric tones, blush, ivory, sand, and soft rose.

Do not include text, logo, watermark, cluttered set dressing, plastic fabric sheen, or generic Western fashion-ad styling.
```

## 2.2 Atelier Page

### Desktop Hero

Prompt:

```text
Create a dramatic atelier hero image in black-and-white or near-monochrome.
Aspect ratio: 16:9 widescreen hero.
Target output size: 2560x1440.

Show artisan hands meticulously hand-embroidering richly textured fabric. The emphasis should be on rhythm, concentration, thread, needlework, and the dignity of slow craft. Use a cinematic editorial close-up with very high tactile detail in fingers, thread tension, cloth grain, and the surface of the fabric. Let the image feel intimate, serious, and handcrafted.

Do not include text, logo, watermark, extra objects that dilute the scene, distorted hands, or anything that makes it look like a generic sewing tutorial image.
```

### Desktop Silks

Prompt:

```text
Create a rich editorial still life of Pakistani luxury silks in warm pink, crimson, blush, and muted rose tones.
Aspect ratio: 4:5 portrait.
Target output size: 2048x2560.

Show draped silk with sculptural softness, controlled sheen, elegant folds, and strong tactile depth. The image should feel luxurious, premium, and quietly dramatic rather than decorative or chaotic. Treat the fabrics like objects of devotion, not like retail stock.

Do not include text, logo, watermark, visible packaging, random props, artificial plastic shine, or busy background elements.
```

### Desktop Needle Macro

Prompt:

```text
Create a macro editorial image of a needle passing through textured fabric.
Aspect ratio: 1:1 square.
Target output size: 1800x1800.

Focus on the exact point of contact, thread tension, cloth grain, and the intimacy of handcraft. The image should be quiet, minimal, and extremely tactile, with believable light and material realism. Let it feel premium and contemplative rather than instructional.

Do not include text, logo, watermark, extra tools, messy worktable clutter, or fake metallic sheen.
```

### The Cutter

Prompt:

```text
Create a portrait editorial image of a South Asian master cutter in an atelier, shaping fabric on a worktable with calm authority.
Aspect ratio: 2:3 portrait.
Target output size: 1800x2700.

Show pattern pieces, cloth, and hands naturally, but keep the composition elegant and uncluttered. The mood should be dignified, skilled, and heritage-rooted. Use soft atelier light and realistic material textures. Avoid anything theatrical or industrial.

Do not include text, logo, watermark, messy background clutter, exaggerated costume styling, or caricature-like expression.
```

### The Embroiderer

Prompt:

```text
Create a portrait editorial image of a South Asian head embroiderer working on an elaborate garment panel in a refined atelier environment.
Aspect ratio: 4:5 portrait.
Target output size: 2048x2560.

Emphasize concentration, dignity, threadwork detail, and the emotional weight of craft. Use gentle, believable light and premium textile realism. The image should feel intimate and respectful, not documentary-chaotic or commercial.

Do not include text, logo, watermark, clutter, extra people, distorted hands, or generic craft-fair styling.
```

### The Dyer

Prompt:

```text
Create a portrait editorial image of a South Asian artisan dyer working with textiles and pigment in a refined, atmospheric workshop.
Aspect ratio: 2:3 portrait.
Target output size: 1800x2700.

The image should feel artisanal, grounded, premium, and tactile. Use rich material detail and believable surface textures, but keep the environment restrained. Suggest mastery and process without making it look industrial or chemical-lab based.

Do not include text, logo, watermark, bright synthetic color chaos, clutter, or factory aesthetics.
```

### Materials

Prompt:

```text
Create an editorial still life of natural atelier materials: undyed silk thread, cotton, botanical dye references, textile fibers, and related handcrafted materials arranged with restraint.
Aspect ratio: 1:1 square.
Target output size: 1800x1800.

The mood should feel earthy, premium, contemplative, and rooted in material integrity. Use warm natural light and tactile realism. Make it feel like the origin of couture, not a craft store flatlay.

Do not include text, logo, watermark, bright plastic tools, retail packaging, or decorative clutter.
```

### Mobile Atelier Hero

Prompt:

```text
Create a mobile-first hero image for a luxury Pakistani atelier page.
Aspect ratio: 4:5 portrait optimized for mobile.
Target output size: 1600x2000.

Show a close, emotionally rich image of hand embroidery on silk with visible gold thread and strong tactile depth. The composition should work well in a tall mobile crop and keep the center area visually strong for title overlay. The mood should be reverent, intimate, and handcrafted.

Do not include text, logo, watermark, distracting props, or generic sewing imagery.
```

### Mobile Weaver

Prompt:

```text
Create a portrait image of a South Asian master weaver in a heritage textile setting.
Aspect ratio: 4:5 portrait.
Target output size: 1600x2000.

The image should feel calm, dignified, and premium, with loom or woven texture present but not overwhelming. Use believable soft light, tactile textile detail, and a respectful editorial tone.

Do not include text, logo, watermark, cluttered background, or touristic costume styling.
```

### Mobile Embroiderer

Prompt:

```text
Create a portrait image of a South Asian female embroiderer in soft atelier light, showing her relationship to the garment and threadwork.
Aspect ratio: 3:4 portrait.
Target output size: 1800x2400.

The image should feel intimate, respectful, and elegant, with strong tactile detail and believable craftsmanship. Keep the frame uncluttered and premium.

Do not include text, logo, watermark, distorted hands, or craft-market cliché styling.
```

### Mobile Artisan, Dormant Asset

- Declared in code but not currently rendered in the mobile atelier JSX

Prompt:

```text
Create a portrait image of a South Asian atelier artisan at work in a refined Pakistani couture environment.
Aspect ratio: 4:5 portrait.
Target output size: 1600x2000.

Show one artisan in a calm, tactile, editorial frame with a visible relationship to cloth, handwork, and process. The image should feel intimate, premium, and heritage-rooted rather than documentary-chaotic. Use soft atelier light, believable fabric texture, and restrained composition.

Do not include text, logo, watermark, cluttered worktables, factory energy, distorted hands, or costume-like styling.
```

### Mobile Sketch, Dormant Asset

- Declared in code but not currently rendered in the mobile atelier JSX

Prompt:

```text
Create an editorial image of couture sketch work for a Pakistani atelier page.
Aspect ratio: 4:5 portrait.
Target output size: 1600x2000.

Show refined fashion sketch pages, tracing paper, hand-drawn silhouette studies, and subtle material notes arranged in a premium, tactile composition. The image should feel like the early concept stage of a Pakistani couture garment, elegant and intentional rather than like a classroom art desk.

Use warm natural light, restrained color, and paper texture detail. Do not include readable text, logos, watermark, clutter, neon stationery, or generic Pinterest flatlay styling.
```

### Mobile Materials, Dormant Asset

- Declared in code but not currently rendered in the mobile atelier JSX

Prompt:

```text
Create an editorial still life of atelier materials for the mobile Pakistani atelier page.
Aspect ratio: 4:5 portrait.
Target output size: 1600x2000.

Show natural fibers, silk thread, fabric swatches, botanical dye references, and tactile couture materials arranged with restraint. The image should feel earthy, premium, and quietly luxurious, like the material soul of a Pakistani couture house.

Use soft warm light, believable texture, and a calm, uncluttered composition. Do not include text, logo, watermark, plastic craft supplies, retail packaging, or decorative clutter.
```

## 2.3 Gallery Page

### Crimson Heirloom

Prompt:

```text
Create a high-fashion editorial image of a South Asian model wearing a deep crimson embroidered Pakistani couture garment.
Aspect ratio: 16:10 landscape.
Target output size: 2560x1600.

The mood should be dramatic, heritage-rich, luxurious, and ceremonial, but still believable and refined. The garment should feel sculptural and emotionally powerful without becoming costume-like. Keep the styling modest and aligned with Pakistani couture: no exposed midriff, no bare belly, no revealing choli construction, no cleavage. The image must not drift into generic Indian lehenga-choli exposure styling.

Use rich but controlled color, premium light, believable fabric and embroidery detail, and an editorial composition that feels timeless.

Do not include text, logo, watermark, excessive palace décor, clutter, plastic skin, or random props that dilute the garment.
```

### Golden Embroidery Detail

Prompt:

```text
Create a macro editorial detail image of gold and silver hand embroidery on luxury fabric.
Aspect ratio: 3:4 portrait.
Target output size: 1800x2400.

Show exquisite tactile visibility, dimensional light, believable thread texture, and premium textile realism. The image should feel precious, quiet, and focused entirely on craftsmanship.

Do not include text, logo, watermark, unrelated objects, plastic metallic glare, or messy background noise.
```

### Breath of Organza

Prompt:

```text
Create an editorial image focused on translucent layers of blush, cream, or pale rose organza moving softly in air.
Aspect ratio: 3:2 landscape.
Target output size: 2400x1600.

The image should feel weightless, feminine, sculptural, and luxurious rather than literal product photography. Emphasize softness, translucency, volume, and believable fabric behavior. Let the mood stay calm and premium.

Do not include text, logo, watermark, obvious mannequin cues, retail display energy, or distracting props.
```

### Silhouettes in Stone

Prompt:

```text
Create an editorial fashion image of a South Asian woman walking through a restrained stone courtyard or heritage architectural space while wearing a pale embroidered Pakistani garment.
Aspect ratio: 4:5 portrait.
Target output size: 2048x2560.

The mood should suggest silence, memory, elegance, and history. Keep the styling modest and refined: no bare belly, no exposed midriff, no revealing blouse construction, no deep neckline. The garment should feel graceful and premium, and the environment should support the image without overpowering it.

Do not include text, logo, watermark, tourist-shot energy, clutter, or overdecorated palace fantasy cues.
```

## 2.4 Contact Page

### Contact Hero

Prompt:

```text
Create a soft, luxurious atmospheric background image for a Pakistani couture contact page.
Aspect ratio: 16:9 landscape.
Target output size: 2560x1440.

Show natural light washing over textured cream walls, fabric shadows, and subtle architectural detail. No people are necessary. The image should feel calm, elegant, minimal, and premium, with enough softness to sit behind large contact-page copy.

Do not include text, logo, watermark, loud decorative props, or anything overtly commercial.
```

### Contact Footer Fabric

Prompt:

```text
Create a close editorial fabric image of richly draped burgundy or mulberry silk with refined folds and soft shadow gradients.
Aspect ratio: 16:9 landscape.
Target output size: 2560x1440.

The image should work as a footer atmosphere image behind copy and overlay, so keep it elegant and text-safe rather than too busy. Focus on premium drape, rich textile tone, and believable silk sheen.

Do not include text, logo, watermark, props, or visible product packaging.
```

### Mobile Boutique Location

Prompt:

```text
Create an editorial exterior or interior image of a luxury South Asian fashion boutique that feels intimate, premium, and architectural.
Aspect ratio: 1:1 square.
Target output size: 1800x1800.

The image should communicate quiet luxury and place, not overt storefront branding. Focus on materiality, mood, and elegant composition. It should feel like the physical world of a Pakistani couture house.

Do not include text, logo, watermark, obvious storefront signage, clutter, or mall-like retail cues.
```

## 2.5 Shipping & Returns Page

### Hero Garment Portrait

Prompt:

```text
Create a refined editorial product portrait of a South Asian woman wearing an ivory Pakistani luxury silk kurta with visible embroidery detail.
Aspect ratio: 4:5 portrait.
Target output size: 2048x2560.

The image should feel product-focused but elevated, suitable for a policy page that still belongs to the same couture brand world. Keep the silhouette modest and elegant: no exposed belly, no visible midriff, no revealing blouse styling, no deep neckline. Show believable silk texture, embroidery, and premium but calm posture.

Do not include text, logo, watermark, clutter, plastic sheen, or hyper-commercial catalog energy.
```

### Embroidery Detail

Prompt:

```text
Create a close detail crop showing embroidery craftsmanship on an ivory or light-toned Pakistani luxury garment.
Aspect ratio: 1:1 square.
Target output size: 1800x1800.

Focus on neckline, sleeve, cuff, or another detail area with strong stitch visibility and believable textile texture. The image should feel tactile, premium, and quiet.

Do not include text, logo, watermark, unrelated props, or exaggerated metallic glare.
```

### Back View

Prompt:

```text
Create a clean editorial back-view image of the same Pakistani garment, showing fall, drape, and back construction elegantly.
Aspect ratio: 1:1 square.
Target output size: 1800x1800.

Keep the shot modest, refined, and product-readable, with believable posture and soft light. The focus should remain on silhouette and garment detail.

Do not include text, logo, watermark, clutter, or theatrical posing.
```

### Mobile Packaging Image

Prompt:

```text
Create a premium packaging image for a luxury Pakistani fashion brand.
Aspect ratio: 4:3 landscape.
Target output size: 2400x1800.

Show a beautifully wrapped garment box with tissue, ribbon, and careful presentation. The mood should communicate care, ceremony, refinement, and trust. Use soft premium lighting and elegant composition.

Do not include text, logo, watermark, cheap gift-box styling, clutter, or loud color accents.
```

## 2.6 Privacy Policy Page

### Privacy Illustration / Conceptual Image

- Used in: desktop `/privacy-policy`

Prompt:

```text
Create a subtle conceptual editorial image for a privacy policy page of a luxury fashion atelier.
Aspect ratio: 4:3 landscape.
Target output size: 2400x1800.

Use an abstract but elegant still life made from layered translucent paper, archival envelopes, thread, fabric, and soft shadow to suggest discretion, record-keeping, care, and trust. The image should feel premium, quiet, minimal, and emotionally restrained rather than literal or technological.

Compose it so it works for a 4:3 crop in a content block. Do not use literal padlock icons, tech shields, keyboards, stock-business imagery, text, logos, or watermarks.
```

## 3. Category-Specific Complete Product Prompts

Use these instead of the base product prompt when you want the prompt itself to fully encode the category.

### Bridal Product Prompt

```text
Create a luxury product editorial image for a Pakistani bridal couture garment.
Aspect ratio: 4:5 portrait, with crop safety for 3:4 product card use.
Target output size: 2048x2560.

Show one South Asian model wearing a ceremonial Pakistani bridal look with rich embroidery, longer drape, regal posture, and heirloom-level craftsmanship. Keep the image elevated and premium, but avoid costume energy. The styling must remain modest and distinctly Pakistani: no exposed midriff, no bare belly, no revealing choli styling, no deep cleavage, no overly transparent bodice. It should not resemble generic Indian lehenga-choli exposure styling.

The garment must be clearly readable from neckline to hem, with embroidery, silhouette, and fabric behavior visible. Use a refined editorial setting, soft directional light, and a restrained architectural background. The mood should feel ceremonial, quiet, and luxurious.

Do not include text, logo, watermark, clutter, palace fantasy overload, plastic skin, distorted anatomy, or props that compete with the garment.
```

### Festive Product Prompt

```text
Create a luxury product editorial image for a Pakistani festive garment.
Aspect ratio: 4:5 portrait, with crop safety for 3:4 product card use.
Target output size: 2048x2560.

Show one South Asian model in a richly colored festive Pakistani outfit that feels celebratory, elegant, and premium while remaining restrained. The garment should have visible embroidery, graceful drape, and warm presence. Keep the styling modest: no visible midriff, no bare belly, no revealing blouse styling, no deep neckline, no transparent bodice treatment.

Use warm light, refined mood, and a minimal but elegant environment. The image should feel celebratory without becoming loud or party-like. Keep the garment fully readable and suitable for product crops.

Do not include text, logo, watermark, clutter, nightclub styling, plastic fabric sheen, or distracting props.
```

### Casual Product Prompt

```text
Create a luxury product editorial image for a Pakistani casual garment.
Aspect ratio: 4:5 portrait, with crop safety for 3:4 product card use.
Target output size: 2048x2560.

Show one South Asian model wearing an airy, wearable, day-lit Pakistani outfit with relaxed poise and subtle refinement. The silhouette should feel easy and elegant, with believable fabric, clean lines, and modest styling. No bare belly, no exposed midriff, no revealing blouse construction, no deep neckline.

Use a soft day-lit editorial setting with calm architectural cues and premium textile realism. The garment must remain fully readable from neckline to hem and work for product cards and detail pages.

Do not include text, logo, watermark, clutter, hyper-glam styling, or props that hide the garment.
```

### Evening Product Prompt

```text
Create a luxury product editorial image for a Pakistani evening garment.
Aspect ratio: 4:5 portrait, with crop safety for 3:4 product card use.
Target output size: 2048x2560.

Show one South Asian model in a refined evening silhouette with sculptural presence, richer shadow depth, and premium embroidery or fabric treatment. The mood should be dramatic but controlled. Keep the styling modest and distinctly Pakistani: no exposed midriff, no bare belly, no revealing choli styling, no deep cleavage, no transparent bodice.

Use dusk-toned lighting or shadow-rich editorial light, with a restrained setting that supports the garment without dominating it. Keep the silhouette and drape clearly readable for product use.

Do not include text, logo, watermark, nightclub clichés, clutter, fantasy styling, or distracting props.
```

### Pret Product Prompt

```text
Create a luxury product editorial image for a Pakistani pret garment.
Aspect ratio: 4:5 portrait, with crop safety for 3:4 product card use.
Target output size: 2048x2560.

Show one South Asian model in a polished, modern, urban-luxury Pakistani outfit with clean lines and practical elegance. The image should feel contemporary, premium, and easy to wear, while remaining modest and faithful to Pakistani silhouette language. No bare belly, no visible midriff, no revealing blouse styling, no deep neckline.

Use a clean architectural background, soft premium light, and clear product-first composition. The garment should be fully legible and suitable for product card and product detail usage.

Do not include text, logo, watermark, clutter, Western fast-fashion energy, or distracting props.
```

### Atelier Product Prompt

```text
Create a luxury product editorial image for a Pakistani atelier-category garment.
Aspect ratio: 4:5 portrait, with crop safety for 3:4 product card use.
Target output size: 2048x2560.

Show one South Asian model in a hand-finished Pakistani outfit that feels artisanal, heritage-aware, tactile, and quietly editorial. Emphasize fine construction, handwork, fabric depth, and house identity rather than mass-retail polish. Keep the styling modest and unmistakably Pakistani: no exposed midriff, no bare belly, no revealing choli styling, no cleavage, no sheer bodice treatment.

Use a restrained atelier or architectural setting, soft directional light, and strong textile realism. The image should feel quieter and more house-specific than a generic campaign image, while still staying product-readable.

Do not include text, logo, watermark, clutter, fantasy palace cues, or props that overpower the garment.
```

## 4. Suggested Generation Priority

1. Home hero
2. Home bespoke image
3. Ready-to-wear hero
4. Custom hero
5. Product cover image system
6. Product gallery image system
7. Ready campaign insert
8. Atelier page set
9. Gallery page set
10. Contact page set
11. Shipping page set
12. Privacy conceptual image

## 5. Naming Suggestions

- `site/home/home-hero-v1.webp`
- `site/home/home-bespoke-v1.webp`
- `site/ready/ready-hero-v1.webp`
- `site/custom/custom-hero-v1.webp`
- `products/<slug>/cover-v1.webp`
- `products/<slug>/gallery-detail-v1.webp`
- `products/<slug>/gallery-angle-v1.webp`
- `products/<slug>/gallery-back-v1.webp`
- `editorial/ready/fluidity-campaign-v1.webp`
- `editorial/atelier/hero-hands-v1.webp`
- `editorial/gallery/crimson-heirloom-v1.webp`

## 6. Notes for Gemini Runs

- Ask Gemini for one strong result first, then iterate on one change at a time
- If a slot must survive multiple crops, keep crop safety in the prompt
- If Gemini starts exposing midriffs or making clothing too revealing, restate Pakistani modest-wear constraints verbatim
- If faces or hands become unstable, tighten the prompt toward textile-first composition
