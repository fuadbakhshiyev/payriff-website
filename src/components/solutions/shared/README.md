# Solutions template

`SolutionPage` renders a whole page: header, wave background, hero with the browser window,
"How it works" with two cards, FAQ, app banner, footer and scroll reveal. Do not mount those again.

```tsx
// src/app/solutions/wallet/page.tsx
import type { Metadata } from "next";
import { ArtStage } from "@/components/solutions/shared/art-stage";
import { SolutionPage } from "@/components/solutions/shared/solution-page";

export const metadata: Metadata = { title: "Wallet", description: "…" };

export default function WalletPage() {
  return (
    <SolutionPage
      hero={{
        title: "Wallet",
        lead: "Dark part of the title",
        rest: "grey part.",
        path: "payriff/dashboard/wallet",
        // export of the 1191×647 screen node (@2x, webp)
        screen: { src: "/solutions/wallet/screen.webp", alt: "Payriff wallet page with …" },
      }}
      how={{
        lead: "…",
        rest: "…",
        cards: [
          { title: "…", text: "…", art: <MyArt /> },
          { title: "…", text: "…", art: <OtherArt /> },
        ],
      }}
      faq={[{ question: "…", answer: "…" }]}
    />
  );
}
```

- `art` fills a `relative overflow-hidden` light panel (630×470 desktop, 327×350 phone).
- `ArtStage width height scale` centres art drawn at its desktop Figma size; `scale` is
  mobile width / desktop width. Move it with `className="mt-6"` and the like.
- `how.learnMoreHref` overrides the default docs link. `children` go between the cards and the FAQ.
- The root layout adds "| Payriff" to `metadata.title`.
- Parts are exported separately too: `hero.tsx` (`SolutionHero`, `BrowserFrame`),
  `how-it-works.tsx` (`HowItWorks`, `FeatureCard`), `buttons.tsx` (`HeroButtons`, `LearnMore`).
