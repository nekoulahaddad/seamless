# Final visual refinements

Verified on 27 November 2026 in the main application preview at `http://127.0.0.1:4182/`.

## Visual and functional verification

- About uses the supplied scientist photograph on desktop and a dedicated full-width crop on phones. The edited patch covers only the originally photographed capsule and its immediate surroundings. The browser registers the animated capsule to the original pinch and restores its position on reverse scroll.
- At 360, 390, 768, 1024, 1440 and 1920 px the images and seven cards fit without horizontal overflow. At the three compact widths the end of About leaves no more than 36 CSS px from the photo to the Expertise eyebrow. The live capsule and scanner still animate through the shortened phone section.
- Why Work With Us uses a three-plus-four desktop card composition and a seven-row mobile stack. Six distinct SVG objects follow the 12-second ellipse. Browser tests observed a foreground object moving behind the fixed vial, an unchanged vial rectangle, a pause when offscreen and with reduced motion, and resumed movement on return.
- Contact uses gold outline icons. Tests verify the icon colors, mailto activation, clipboard feedback, the checkmark and denied-clipboard feedback. The footer keeps the company identity and safe NMAX link. Privacy and Terms routes still respond, with no legal links or PDF placeholders in the footer.
- TypeScript, both static builds, the static output privacy audit, 12 unit tests and 30 Playwright tests passed. The browser suite includes Chromium, Firefox and WebKit and an automated accessibility check. Physical-device and field-performance validation remain part of release verification.

## Local performance

| Measurement | Result |
| --- | ---: |
| All application JavaScript, gzip | 53.6 KiB |
| Application entry, gzip | 2.9 KiB |
| Orbital frame interval p95, 1440 px desktop | 16.7 ms |
| Orbital frame interval p95, 390 px at 4× CPU throttling | 16.7 ms |
| Responsive About WebP, desktop / phone | 130.2 / 69.2 KiB |
| Vial and atmospheric WebPs combined | 89.7 KiB |

Frame measurements used 160 requestAnimationFrame intervals per profile with the scene visible in headless Chromium. The orbit has no additional rendering dependency. The frame results describe this local run. Production field data and physical-device performance remain to be verified.

Run `node prototype/review-refinements.mjs` against the main preview to repeat the width and screenshot checks.
