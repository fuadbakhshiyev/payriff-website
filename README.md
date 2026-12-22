# Payriff saytı

Payriff-in marketinq saytı: 19 səhifə, Figma dizaynı əsasında.

**Texnologiyalar:** Next.js 16 (App Router), React 19, Tailwind CSS 4, TypeScript. Animasiya kitabxanası yoxdur, hamısı CSS, SVG, Canvas və kiçik React komponentləridir.

## İşə salmaq

Lazımdır: Node.js `>=20.9.0` və pnpm. Mühit dəyişəni (`.env`) tələb olunmur.

```bash
pnpm install
pnpm dev
```

Sayt http://localhost:3000 ünvanında açılır.

| Əmr | Nə edir |
|---|---|
| `pnpm dev` | Development server |
| `pnpm build` | Production build |
| `pnpm start` | Hazır build-i işə salır |
| `pnpm lint` | ESLint |
| `pnpm exec tsc --noEmit` | Tip yoxlaması |

## Səhifələr

| Bölmə | Ünvanlar |
|---|---|
| Əsas | `/`, `/about`, `/pricing`, `/resources`, `/contact`, `/privacy` |
| Məhsullar | `/oneclick`, `/citycard`, `/mobile-app` |
| Solutions | `/solutions/` + `dashboard`, `invoices`, `create-an-invoice`, `bulk-invoice`, `payout`, `transactions`, `qr-payments`, `wallet`, `delivery-paylink`, `terminal-payments` |

## Qovluqlar

```
src/
  app/                  səhifələr, layout, globals.css (rənglər, ortaq animasiyalar)
  components/
    site/               header, footer, FAQ, tətbiq banneri
    ui/                 ortaq hissələr: scroll animasiyası, dalğalar, başlıqlar
    home/, about/ ...   hər səhifənin öz bölmələri
    products/           Oneclick, CityCard, Mobile app
    solutions/shared/   bütün Solutions səhifələrinin ortaq şablonu
  lib/site.ts           menyu, footer, xarici linklər və ümumi FAQ
public/                 şəkillər və SVG-lər, səhifələr üzrə
docs/animasiyalar.md    bütün animasiyalar: yeri, texnikası, müddəti
```

## Bilmək lazımdır

- **Linklər və menyu** bir yerdən dəyişir: `src/lib/site.ts`.
- **Səhifənin ən üst elementinə `display: contents` verməyin.** Next.js onun yerini ölçə bilmir və səhifə keçiddən sonra yuxarıdan açılmır.
- **`<html>`-dəki `data-scroll-behavior="smooth"` qalmalıdır**, səbəb eynidir.
- **Next.js versiyası yenidir.** Kod yazmazdan əvvəl `node_modules/next/dist/docs/` içindəki sənədə baxın.

## Hələ hazır deyil

- [ ] Contact formasının backend-i: hazırda ziyarətçinin poçt proqramında `info@payriff.com` ünvanına məktub açır
- [ ] App Store linki: hazırkı 404 verir
- [ ] Contact səhifəsi: ofisin dəqiq ünvanı, satış və dəstək çatının linki
- [ ] Solutions səhifələrindəki "Learn more" düyməsinin ünvanı (hazırda API sənədləri)
- [ ] AZ və RU versiyaları: hazırda yalnız ingiliscədir
- [ ] Safari, Firefox və real telefonlarda yoxlama
