# GetShaadiLink: six-theme reference analysis

**Inspection date:** 29 November 2026
**Reference:** [getshaadilink.in](https://getshaadilink.in/)
**Scope:** Public theme previews and invitation demos only. No private APIs, authentication bypass, or source-code extraction was used.

## Findings at a glance

All six themes were selected through the reference homepage, opened, and inspected from cover through the full invitation on desktop and mobile layouts. The direct `/demo-preview` URL returned a not-found response when opened cold; selecting **Watch demo** from the homepage initialized the preview route successfully. The six themes share a common invitation content sequence, but each has its own cover treatment, opening action, visual motif, couple illustration/scene, and music asset. They are not just palette variations.

Labels below distinguish evidence:

- **Observed** means directly visible in the rendered page or confirmed by an interaction/network request.
- **Inferred** means a likely implementation approach based on rendered behavior or loaded assets, not a claim about private source code.
- **Unverified** identifies behavior that could not be confirmed in this inspection.

## Inspection method and coverage

- Opened the homepage and entered each demo through its **Watch demo** control. The cold `/demo-preview` route failure was worked around through the site’s own navigation.
- Inspected and scrolled each opened invitation at **1440 × 1000** and **390 × 844** viewports. The opened pages were approximately 5,732–5,812 px tall on desktop and 5,496–5,576 px on mobile. No horizontal overflow was seen at 390 px.
- Activated each cover’s opening ritual, checked the opened invitation and sticky preview controls, and toggled each theme’s music control. A countdown was observed updating its seconds.
- Inspected rendered DOM, computed/rendered typography and styles, browser requests, public image/font/audio URLs, and the visible section hierarchy.
- Gallery controls were present, but automated Next/Previous clicks did not produce a dependable visible slide change in the recorded pass. Gallery control operation is therefore **not confirmed**. Buttons that navigate away or submit/share publicly (WhatsApp, maps, calendar, blessings) were not activated, to avoid leaving the preview or changing public sample content.

## Theme comparison

| Requested theme | Reference card / project ID | Cover identity and opening action | Opened-page identity | Palette and motion |
|---|---|---|---|---|
| Jaipur Palace Arch | Royal Palace / `jaipur` | Palace-door panels; **Open Palace Doors** | Parchment lagna-patrika treatment, palace arch/canopy couple scene | Ivory, cream, rust, terracotta, gold; doors part to reveal the invitation |
| Sacred Diya Lamp | Midnight Diya / `diya` | Glowing lamp/night scene; **Light Up Celebration** | Moonlit night setting with lantern-release section | Deep plum/navy, amber, gold; glow bloom and floating/releasing lanterns |
| Lotus Mandala | Temple Lotus / `lotus` | Lotus mandala petals; **Unfold Card** | Sacred-water/lotus-arch couple scene | Blush, rose, pink, warm cream; unfolding/petal reveal |
| Royal Elephant | Royal Elephant / `elephant` | Decorated elephants and entry seal; **Enter Celebration** | Ornamental elephant/royal couple scene | Sandstone, amber, cream, gold, peacock green-blue; scroll approaches the scene |
| Mangal Sutra Thread | Sacred Knot / `thread` | Suspended sacred thread, knot, and bell; drag bell down | Couple/sacred-alliance scene | Cream, vermilion/coral, saffron, gold; user-driven bell/thread drop |
| Floral Garland | Marigold Garland / `garland` | Hanging flower and leaf strands; **Lift Garland** | Varmala-exchange couple scene | Maroon, red, gold, marigold orange, leafy green; lift/reveal and garland motion |

The website’s labels differ slightly from the user brief and Vivaah’s ids. Vivaah currently maps the six themes to `jaipur`, `diya`, `lotus`, `elephant`, `thread`, and `garland` in `src/lib/invitationThemes.ts`.

## Individual theme observations

### 1. Jaipur Palace Arch — “Royal Palace” (`jaipur`)

- **Cover — Observed:** A centered, phone-like invitation card uses a full-bleed couple photograph beneath a dark translucent overlay. Ornate palace-door panels frame the entry control. The invitation prompt says “Tap doors to enter royal celebration” / **Open Palace Doors**.
- **Opening and motion — Observed:** Activating the control parts the door treatment and reveals the invitation. The transition is framed as entering a palace rather than a generic fade between recolored pages.
- **Opened invitation — Observed:** Warm parchment/cream content sits inside a palace-themed page. The opening content includes a lagna patrika/family greeting. The couple section uses an arch/canopy setting; later sections retain rust/gold ornament and a wave-printed backdrop.
- **Typography and palette — Observed:** Cream and ivory paper surfaces, rust/terracotta, and gold accents. Display names and headings have a decorative serif character; supporting labels and controls use compact sans-serif/uppercase styling.
- **Responsive — Observed:** The same cover and content sequence fit the 390 px viewport without horizontal scrolling; the centered invitation becomes a narrow, single-column card.
- **Unverified:** Exact door animation timings/easing and the full gallery’s slide-change behavior.

### 2. Sacred Diya Lamp — “Midnight Diya” (`diya`)

- **Cover — Observed:** A dark night-themed cover centers the diya/light motif and the **Light Up Celebration** action. The lamp is the focal point, rather than a palace-door, lotus, or garland frame.
- **Opening and motion — Observed:** The control lights/reveals the celebration. Warm lamp glow blooms against the night colors. The opened page includes a lantern scene with the instruction “Scroll to release sky lanterns”; lanterns float/release as the user progresses through that scene.
- **Opened invitation — Observed:** Deep plum/navy night imagery is continued through the invitation and lantern section. Gold and amber highlight the key details and light sources.
- **Typography and palette — Observed:** Light text and warm gold/amber accents contrast against dark plum and navy. Serif display lettering is paired with simpler sans-serif details.
- **Responsive — Observed:** The dark scene and sections stack into a single column at 390 px without horizontal overflow.
- **Unverified:** Whether the lantern release is driven by scroll position, an intersection trigger, or a timed sequence internally; the rendered effect is visible, the implementation mechanism is not.

### 3. Lotus Mandala — “Temple Lotus” (`lotus`)

- **Cover — Observed:** A centered lotus medallion/mandala is formed from layered petals around the **Unfold Card** action. It is visually distinct from a door, lamp, or suspended thread.
- **Opening and motion — Observed:** The card unfolds from the lotus cover into the invitation. Petal geometry remains the framing motif.
- **Opened invitation — Observed:** The couple scene evokes sacred water and a lotus/temple arch. A scroll cue reads “Scroll by the sacred waters.”
- **Typography and palette — Observed:** Blush, rose and pink accents sit with warm light surfaces; refined serif names/headlines contrast with restrained utility text.
- **Responsive — Observed:** The mandala/cover and opened invitation fit within the 390 px mobile viewport without horizontal overflow.
- **Unverified:** Exact petal transform sequence and timing, plus a confirmed gallery slide change.

### 4. Royal Elephant (`elephant`)

- **Cover — Observed:** Decorated elephants occupy the lower cover area beneath an ornamental entry seal. The action is **Enter Celebration**. This scene has a distinct architectural/animal composition rather than merely a changed background color.
- **Opening and motion — Observed:** The entry control reveals the invitation. The opened scene carries the elephant motif forward; a cue reads “Scroll down to walk closer,” and the illustration is staged as a scene the guest approaches while scrolling.
- **Opened invitation — Observed:** Sandstone/cream palace architecture, amber/gold ornament, and peacock green-blue details frame the invitation and couple scene.
- **Public assets — Observed:** A request for `royal_elephant_transparent.png` was seen in the public asset traffic. This identifies a served asset, not its reuse rights.
- **Responsive — Observed:** Elephants and content adapt to a single-column 390 px view without horizontal overflow.
- **Unverified:** Whether the approach effect is purely scroll-linked or uses section-entry triggers; exact movement timing.

### 5. Mangal Sutra Thread — “Sacred Knot” (`thread`)

- **Cover — Observed:** A hanging sacred-thread treatment, knot, and golden bell form the cover. Unlike the other five themes, the opening action is gesture-based: drag the bell downward.
- **Opening and motion — Observed:** Dragging the bell down activates the entry. The open scene depicts a couple and a sacred alliance/tie moment. The scroll cue reads “Scroll to tie the holy alliance.”
- **Opened invitation — Observed:** Cream surfaces and thread-like ornament are accented with red/coral, saffron, and gold. The thread/knot motif connects the cover and later scene.
- **Responsive — Observed:** The gesture control and invitation fit at 390 px without horizontal overflow.
- **Unverified:** Keyboard-accessible equivalent of the drag gesture and the exact thread physics/easing were not confirmed.

### 6. Floral Garland — “Marigold Garland” (`garland`)

- **Cover — Observed:** Suspended flower strands and leaves frame a medallion; the instruction is “Tap the medallion to lift garland,” with **Lift Garland** as the action.
- **Opening and motion — Observed:** The garland lifts to reveal the invitation. The opened couple scene includes a varmala exchange; the scroll cue reads “Scroll to complete varmala ceremony.”
- **Opened invitation — Observed:** Maroon/red and gold are balanced with marigold orange and leafy green. The floral identity continues into the couple scene and borders.
- **Typography and responsive — Observed:** Decorative serif display names with compact supporting labels. The narrow mobile layout retains the garland treatment and fits without horizontal overflow.
- **Unverified:** Exact garland lift timing and the gallery’s slide-change behavior.

## Shared invitation structure and interaction inventory

### Common section hierarchy — Observed

1. Theme-specific cover/opening ritual.
2. Welcome/name hero with a scroll-to-explore cue and countdown.
3. Lagna Patrika / family details / greetings.
4. Three-event timeline; each event shows ceremony details and an **Add to Calendar** affordance.
5. Our Story.
6. Meet the Couple, with theme-specific scene artwork.
7. Sacred Moment photo in a decorated frame.
8. Our Gallery, with four slide-position controls and previous/next controls.
9. Venue and a Google Maps affordance.
10. Blessings & Shagun form and a sample blessing ledger.
11. Footer.

The opened page uses a centered invitation/card column over a full-page decorative/photo background. A sticky preview header provides **Close Preview** and share controls; music controls are also available as floating controls. Section content is shared, while the cover, couple illustration, ornamental frames, and scroll-story cues vary by theme.

### Interactions checked

| Interaction | Result |
|---|---|
| Homepage theme entry | Each of the six demos opened through the homepage’s Watch demo path. |
| Cover opening | All six theme-specific opening actions succeeded, including the Sacred Knot bell drag. |
| Close Preview | Clicked in each theme; returned to `/`. |
| Music control | Control was toggled for each theme; accessible title changed between “Pause music” and “Play classical background music.” Browser network traffic showed a theme-specific MP3 request (listed below). Actual audible playback could not be confirmed in the headless session. |
| Countdown | Seconds visibly updated while the invitation was open. |
| Gallery | Previous/Next and four slide-position controls were present. Recorded automated clicks did not yield a dependable visible slide change, so gallery operation remains unverified. |
| WhatsApp share | Visible, not activated; would leave the preview and open an external share flow. |
| Google Maps / Add to Calendar | Visible, not activated; external navigation/download behavior not verified. |
| Blessings form | Visible with a sample ledger; not submitted, to avoid changing the public demo’s sample content. Validation and persistence were not verified. |

## Public assets and typography

### Publicly served URLs observed

Sample imagery requested by the preview included:

- `https://getshaadilink.in/samples/couple1.jpg`
- `https://getshaadilink.in/samples/couple2.jpg`
- `https://getshaadilink.in/samples/couple_realistic.png`
- `https://getshaadilink.in/samples/mandap.jpg`
- `https://getshaadilink.in/samples/flowers.jpg`
- `https://getshaadilink.in/samples/royal_elephant_transparent.png`

Theme-specific music network requests observed:

| Reference theme | Public audio URL observed |
|---|---|
| Royal Palace | `https://getshaadilink.in/samples/main_shayar_to_nahin.mp3` |
| Midnight Diya | `https://getshaadilink.in/samples/janam_janam_ka_saath_hai.mp3` |
| Temple Lotus | `https://getshaadilink.in/samples/gaata_rahe_mera_dil.mp3` |
| Royal Elephant | `https://getshaadilink.in/samples/pal_pal_dil_ke_paas.mp3` |
| Sacred Knot | `https://getshaadilink.in/samples/ek_pyar_ka_nagma_hai.mp3` |
| Marigold Garland | `https://getshaadilink.in/samples/aaja_sanam_madhur_chandni.mp3` |

These URLs were observed in public requests only; the media was not downloaded. The tracks are recognizable commercial recordings. Their presence on the reference site does not establish permission for redistribution or use in Vivaah. Obtain licensed audio or use commissioned/royalty-cleared replacements before shipping matching tracks.

### Font findings

Font resources observed in the page/network include **Inter, Playfair Display, Cormorant Garamond, Cinzel, Lora**, and **JetBrains Mono**. Rendered hierarchy uses a clean sans-serif for controls/body utility text and decorative serif faces for names and display headings; compact uppercase labels add a ceremonial/editorial feel. JetBrains Mono was fetched but was not visually apparent in the main invitation text. Exact per-element font-family assignments and responsive type scale should be read from the reference’s computed styles again during implementation; this document records the visible roles and font resources, not a complete CSS token dump.

## Motion and visual system

### Direct observations

- Every theme introduces the invitation through its own ritual: doors, lamp, lotus unfold, elephant entry, dragged bell/thread, or lifted garland.
- The cover motif carries into the opened invitation and later couple scene. Theme identity is reinforced by illustration, border, background treatment, and scroll cue, not only hue.
- Scroll-story sections use theme-specific approach/release/ceremony language and visible scene changes. The Diya scene includes floating/releasing lanterns; the Elephant scene invites a closer approach; the Thread and Garland scenes progress toward tying a knot and completing varmala.
- The countdown updates, music has a persistent control, and preview has a sticky close action.

### Public animation-code inspection

**Observed:** The browser loaded public JavaScript bundles for the page, invitation view, and a `vendor-motion` chunk (HTTP 200). The invitation bundle includes motion-component props such as `initial`, `animate`, `whileInView`, `viewport`, and `transition`, plus scroll progress and transform hooks. This is evidence about the publicly delivered client behavior only; no bundle code has been copied into Vivaah.

- Scroll-entering sections use one-time `whileInView` reveals with opacity/vertical movement, typically around 0.5–0.9 seconds with ease-out transitions and a small negative viewport margin.
- A couple scene derives horizontal position, opacity, and scale values from that scene’s scroll progress (`useScroll`/`useTransform` pattern).
- The cover photo has a repeating scale breathing effect from 1 to 1.08 over 25 seconds with ease-in-out timing.
- Falling flower/petal-like glyphs use staggered delays (0.15 seconds per item) and randomized durations around 1.8–3.3 seconds; they are present in some themes, not all.
- A decorative canvas animation uses a `requestAnimationFrame` update/draw loop and registers resize handling; the loop is tied to the opened invitation/theme and is cleaned up when it stops.
- CSS utility animations also run for drifting decorative layers, pulsing details, and the floating music equalizer. The observed drifting layers use approximately 20- and 25-second linear cycles; equalizer bars cycle at about 0.8–1.2 seconds.
- The preview/scene exit transition uses opacity and scale over about 1.5 seconds with ease-in-out timing.

The bundle names suggest a Motion/Framer Motion based animation layer, but the exact package version and theme-by-theme component implementation were not independently verified. The statements above describe patterns and values found in the public client code, not a recommendation to reuse that code.

### Remaining implementation inference

The public bundle and computed styles establish the broad animation techniques, but not the complete design system, every theme’s trigger thresholds, or all source-level component boundaries. Recreate equivalent behavior independently using Vivaah’s own components and assets.

## Vivaah implementation recommendation

Current project structure already has six persisted ids and a shared preview renderer: `src/lib/invitationThemes.ts` contains the theme registry; `src/components/DemoPreviewExperience.tsx` owns the sample preview and shared page structure; `src/app/demo-preview/page.tsx` and `src/app/invitation/[slug]/page.tsx` expose preview/public invitation routes. Keep these IDs stable so saved invitation records continue mapping correctly.

Recommended architecture for the later implementation phase:

1. **One content model, shared sections.** Keep names, family details, events, story, gallery, venue, blessings, and countdown data independent of theme. Render common semantic sections once.
2. **A typed `ThemeDefinition` registry.** For each stable theme id, define palette/design tokens, font roles, decorative asset references, audio configuration, cover component/ritual, and couple-scene/scroll-story variant.
3. **Six distinct cover experiences.** Implement six independently composed cover components/actions. Do not make all covers the same card with a different `--theme-color`.
4. **Theme-specific scene components.** Give each theme its own couple scene, ornamental frames, background treatment, and scroll cue/effect while reusing the common event/story/gallery/venue/blessing sections.
5. **Responsive shell and accessible motion.** Reuse a fluid single-column mobile shell and desktop centered invitation. Provide keyboard-operable alternatives to drag/click rituals, pause controls where appropriate, and respect `prefers-reduced-motion`.
6. **Asset and audio licensing.** Prefer original/commissioned artwork and licensed audio. Do not copy private implementation code or assume public media URLs grant reuse rights.
7. **Validate per theme and viewport.** During implementation, test every cover ritual, close/share/music control, section layout and scroll state at desktop and mobile widths; separately verify form validation and external links without mutating the reference demo.

## Limitations and unverified details

- The cold `/demo-preview` URL returned a not-found response; theme navigation from the homepage worked for all six, so inspection continued through the supported UI.
- Mobile checks were performed at 390 × 844, not across every device width. The exact breakpoint table and behavior at widths below 390 px were not established.
- A headless browser confirmed music requests and control state but could not confirm audible output.
- Gallery controls appeared in every theme, but the recorded Next/Previous clicks did not demonstrate a reliable slide change. Gallery functionality needs a manual browser pass or a better selector/timing before implementation relies on the observed behavior.
- WhatsApp, Google Maps, calendar actions, and blessing submission were visible but deliberately not invoked; external destinations, download behavior, form validation, and backend persistence were not tested.
- Exact animation durations, easing, scroll trigger thresholds, and source implementation are not available from rendered output alone.
- Public media URLs and fonts were discovered, but ownership and reuse licenses were not verified.

## Inspection conclusion

All six reference themes were inspected through cover, opening action, opened page, full desktop/mobile scroll, and visible interaction controls. The shared invitation content gives a clear reusable foundation, while six distinct cover rituals, scene illustrations, color/material systems, and scroll narratives are the main theme-specific implementation work. Use this document as the design/behavior baseline before modifying Vivaah theme code.
