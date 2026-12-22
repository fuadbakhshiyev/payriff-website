# Payriff saytı: animasiyalar

Frontend developer üçün. Hər animasiyanın harada olduğu, nə ilə qurulduğu və hansı dəyərləri işlətdiyi buradadır. Dəyərlər koddan götürülüb.

## 1. Qısa xülasə

- **Animasiya kitabxanası yoxdur.** GSAP, Framer Motion və ya Lottie işlədilməyib, `package.json`-da yalnız `next`, `react` və `react-dom` var.
- **İstifadə olunanlar:** CSS `@keyframes` və `transition`, SVG `stroke-dashoffset`, Canvas 2D, `IntersectionObserver`, `requestAnimationFrame`.
- **Stack:** Next.js 16.5.3 (App Router), React 19.3.1, Tailwind CSS 4.3.3, TypeScript.
- **Keyframe-lər:** homepage və ortaq olanlar `src/app/globals.css`-də, qalan səhifələrinki öz qovluğundakı `*.module.css` faylındadır.
- **Bölmə 1–3** homepage və ortaq hissələrdir, qalan səhifələr **bölmə 4**-dədir.

| # | Harada | Nə baş verir | Texnika | Fayl |
|---|---|---|---|---|
| 1 | Header | Yuxarıda qalır, şüşənin tonu altındakı bölməyə uyğunlaşır | `position: fixed` + CSS transition | `site/header.tsx` |
| 2 | Hero fonu | Dövr edən video | `<video>` | `home/hero-video.tsx` |
| 3 | Hero partnyorları | Loqolar dayanmadan axır | CSS keyframes | `home/hero.tsx` |
| 4 | Bütün bölmələr | Scroll edəndə aşağıdan gəlir | IntersectionObserver + CSS | `ui/scroll-reveal.tsx` |
| 5 | Footer | Panel, sonra hissələri ardıcıl gəlir | CSS, `--step` gecikməsi | `site/footer.tsx` |
| 6 | Kartların xətli fonu | Yaranır, sonra su kimi dalğalanır | Canvas 2D | `ui/live-waves.tsx` |
| 7 | Card save | Kursor 3 kartın üzərindən keçir | CSS keyframes | `home/functionality.tsx` |
| 8 | 24/7 Support | Mesajlar bir-bir gəlir, fon üzür | React state + CSS transition | `home/support-chat.tsx` |
| 9 | Payout | "Choose bank" kursoru gəlib-gedir | CSS keyframes | `home/functionality.tsx` |
| 10 | CityCard, Oneclick | Ekranlar bir-birinə keçir | React state + CSS transition | `home/product-demos.tsx` |
| 11 | Solutions karuseli | Mausla sürüşdürmə | Pointer Events + scroll-snap | `home/solutions.tsx` |
| 12 | Solutions ikonları | Hissələrdən yığılır | CSS keyframes | `home/solution-icons.tsx` |
| 13 | API Documentation | İşıq xətlərlə dairələrə gedir | SVG `stroke-dashoffset` | `home/integration-lines.tsx` |
| 14 | Knowledge Base | İki kursor gəzir | CSS keyframes | `home/docs.tsx` |
| 15 | Start accepting payments | Ödəniş loqoları orbitdə fırlanır | CSS keyframes | `home/docs-cta.tsx` |
| 16 | FAQ | Yumşaq açılıb-bağlanır | `<details>` + CSS transition | `site/faq.tsx` |

Fayl yolları `src/components/` qovluğuna görədir.

## 2. Ümumi mexanizmlər

### Scroll ilə gəlmə: `ScrollReveal`

Elementə `data-reveal=""` yazmaq kifayətdir.

- JS ekrandan aşağıdakı elementləri `data-reveal="wait"` edir (`opacity: 0`), görünəndə `"in"` edir.
- Animasiya: `reveal`, 0.9s, `cubic-bezier(0.16, 1, 0.3, 1)`, `translateY(56px)` və `opacity: 0`-dan.
- Trigger: `rootMargin: 0px 0px -10% 0px`. Bir dəfə işləyir.
- Yanaşı kartlarda ikinci kart 0.12s gec gəlir (700px-dən yuxarı).
- Daxili ardıcıllıq üçün: `className="reveal-step"` və `style={{ "--step": n }}`. Gecikmə `0.15s + n × 0.08s`.
- JS işləməsə, heç nə gizlənmir.

### Bir dəfəlik giriş: `InView` + `.enter`

`<InView>` elementin 30%-i görünəndə `data-inview="true"` edir. İçindəki `.enter` elementləri o vaxta qədər pauzadadır.

| Dəyişən | Mənası | Standart |
|---|---|---|
| `--from-x`, `--from-y` | Başlanğıc yerdəyişmə | `0` |
| `--from-s` | Başlanğıc miqyas | `1` |
| `--from-r` | Başlanğıc bucaq | `0deg` |
| `--from-o` | Başlanğıc şəffaflıq | `0` |
| `--dur` | Müddət | `0.6s` |
| `--delay` | Gecikmə | `0s` |
| `--ease` | Easing | `cubic-bezier(0.16, 1, 0.3, 1)` |

### Addımlı dövr: `useCycle(count, interval)`

`src/components/ui/use-cycle.ts`. `step` və `previous` qaytarır, `ref` elementə bağlanır. Elementin 25%-i görünəndə işləyir, ekrandan çıxanda dayanır.

## 3. Bölmələr üzrə

### 3.1 Header

- `fixed`, `z-50`. Yuxarıdan 12px (mobil), 24px (desktop).
- `.header-glass` üç vəziyyətdə olur (`data-glass`): `clear` səhifənin yuxarısında, `dark` tünd bölmənin, `light` açıq bölmənin üstündə.
- Tünd bölmələr `data-dark-section=""` ilə işarələnir (hero, docs, footer). Yeni tünd bölməyə də bu atributu yazın.
- Keçid: `color`, `background-color`, `backdrop-filter`, `box-shadow`, 0.3s `ease-out`. Şüşə: `blur(16px)` və `saturate`.
- **Solutions menyusu** açılanda 8px yuxarıdan gəlir və görünür: 0.3s `ease-out`, `@starting-style` (Tailwind `starting:`). Hover-də oxlar 0.3s tərpənir.
- `html { scroll-padding-top: 104px }` anchor linkləri header-in altında qoymur.

### 3.2 Hero

- **Video:** `/home/hero/hero.mp4`, `muted loop playsInline`, poster `/home/hero/hero-poster.webp`. JS ilə başladılır ki, reduced motion-da oynamasın.
- **Loqolar:** `.marquee`, 48s, `linear`, sonsuz, `translateX(-50%)`. Siyahı iki dəfə render olunur, ikincisi `aria-hidden`-dir.

### 3.3 Dalğalı fonlar: `LiveWaves`

Homepage-də Borderless commerce, Payout, CityCard, Oneclick və bütün Solutions kartları. Digər səhifələrdə Contact və Privacy hero-ları, Solutions səhifələrinin fonu.

Figma-dan çıxan SVG `fetch` ilə oxunur, path-lər parse olunur və hər kadrda canvas-da yenidən çəkilir.

**Yaranma:** xətlər bir-bir görünür. Ümumi ardıcıllıq 1.5s, hər xətt 1.3s, 46 vahid aşağıdan, quart ease-out.

**Dalğa:** üç sinus dalğasının cəmi, hamısı eyni istiqamətdə. Vahid: illüstrasiyanın eni / 1000.

| Dalğa | kx | ky | Sürət (rad/s) | Şaquli | Üfüqi |
|---|---|---|---|---|---|
| Böyük | 0.0115 | 0.0045 | 0.6 | 23 | 15 |
| Orta | 0.021 | 0.010 | 0.9 | 8 | 5 |
| Ləpə | 0.034 | -0.012 | 1.25 | 2.5 | 0 |

Gücü `rise` və `sway`, sürəti `phase` dəyərindən dəyişmək olar (`draw` funksiyası). Bezier tutacaqları dalğanın törəməsi ilə hesablanır. Bunu sadələşdirsəniz, xətlərin birləşmə yerlərində sınıqlar görünəcək.

| Prop | Mənası |
|---|---|
| `src` | SVG faylı. Yalnız mütləq `M L H V C Z` komandaları dəstəklənir |
| `color` | Bütün xətləri bu rəngə boyayır |
| `cover` | `background-size: cover` kimi kəsir |
| `bleed` | Kənara çıxan xətlər üçün ehtiyat sahə, px |

**Performans:** ekranda olmayanda dayanır, canvas ən çox 2.6 milyon pikseldir, DPR ən çox 2-dir.

### 3.4 Functionality kartları

| Element | Class | Müddət | Easing |
|---|---|---|---|
| "Pay with 1click" kursoru | `.visit-cards` | 8s, sonsuz | `cubic-bezier(0.5, 0, 0.2, 1)` |
| "Choose bank" kursoru | `.visit-bank` | 6s, sonsuz | `cubic-bezier(0.5, 0, 0.2, 1)` |
| Support fon fiquru, giriş | `.enter` | 1.4s, bir dəfə | standart |
| Support fon fiquru, üzmə | `.drift` | 14s, sonsuz | `ease-in-out` |
| Card save fon fiquru (Figma-da yoxdur, sonradan əlavə olunub) | `.enter`, sonra `.drift` | Support fiquru ilə eyni | eyni |

- Hər iki kursorun "klik"i `scale: 0.92`-dir.
- `.visit-cards` sətirlərin yerini `--row-x`, `--row-1`, `--row-2`, `--row-3` ilə alır, desktop üçün ayrı dəyərlər var. Kartların ölçüsü dəyişsə, bunları da dəyişmək lazımdır.

### 3.5 24/7 Support çatı

- Mesajların vaxtı (Figma timeline): **0.4s, 1.4s, 3.2s, 4.8s, 6.4s**.
- Son mesajdan 7s sonra çat 0.4s-də sönür və yenidən başlayır.
- Hər mesaj: `opacity` 0.2s, `transform` 0.4s, `scale(0.8)`-dən. Müştəri soldan (-36px), əməkdaş sağdan (38px) gəlir.
- Yeni mesaj əvvəlkiləri yuxarı itələyir: siyahının `translateY`-i 0.5s.
- Spring CSS `linear()` ilə yazılıb, faylda `SPRING` sabitidir.
- Kartın 35%-i görünəndə başlayır, ekrandan çıxanda sıfırlanır.

### 3.6 CityCard və Oneclick

Figma prototipi: 1.2s gözləmə + 0.8s keçid, yəni addım 2 saniyədir.

| | CityCard | Oneclick |
|---|---|---|
| Addımlar | 6: ana ekran, 4 panel, biletlər | 5 ekran |
| Nə dəyişir | Panelin `translateY`-i, məzmunun `opacity`-si | Kartın `width`/`height`-ı, məzmunun `opacity`-si |

- `MORPH` = `cubic-bezier(0.7, -0.4, 0.4, 1.4)`: ölçü dəyişməsi.
- `SLIDE` = `cubic-bezier(0.32, 0.72, 0, 1)`: panelin açılıb-bağlanması və biletlər.
- `dissolve()` yeni qatı köhnənin üstündə açır, ona görə arada ağ fon görünmür.
- Ekranlar `public/home/products/` qovluğundakı `.webp` şəkillərdir.

### 3.7 Solutions karuseli

- Touch və trackpad: nativ scroll, `scroll-snap-type: x proximity`.
- Maus: Pointer Events ilə drag. 5px-dən sonra drag sayılır və kartın linki işə düşmür.
- Buraxanda sürət × 260ms qədər irəli gedir və ən yaxın kartda dayanır (`scrollTo`, `smooth`).
- Nöqtələr: `width` keçidi 300ms, klikləmək olur.

### 3.8 Solutions ikonları

Hər ikon `.enter` hissələrindən yığılır, kartın 30%-i görünəndə bir dəfə işləyir. Müddət göstərilməyibsə, 0.6s-dir.

| İkon | Hərəkət |
|---|---|
| Wallet | 3 kart aşağıdan (gecikmə 0.2, 0.3, 0.4s), ön hissə 0.1s |
| Payout | Fon 12° dönür, 3 əskinas yuxarıdan (0.3, 0.5, 0.7s) |
| Delivery | Skuter soldan (1.4s), təkər 720° fırlanır (2s) |
| QR | 4 künc gəlir (0.1–0.4s), skan xətti `.scan` 3.6s, bir dəfə |
| Terminal | 3 qat (0.1, 0.25, 0.4s), 9 düymə 0.55s-dən 0.05s ara ilə, işarə 1.2s |
| Bulk invoice | Çərçivə, sonra 3 sənəd (0.2, 0.4, 0.6s) |
| Bulk payout | Çərçivə, sonra 2 əskinas (0.3, 0.5s) |

### 3.9 API Documentation xətləri: `IntegrationLines`

Hamısı bir **5.2s**-lik dövrdədir, beş işıq eyni anda çıxır və eyni anda çatır.

| Hissə | Class | Dövrün hansı hissəsində |
|---|---|---|
| Payriff nişanından çıxan halqa | `.beam-hub` | 0–32% |
| İşığın yolu | `.beam` | 0–60%, dairəyə təxminən 37%-də çatır |
| Xəttin işıqlı qalması | `.beam-after` | 12–92% |
| Dairənin ətrafının dolması | `.beam-ring` | 35–54%, sonra 94%-ə qədər sönür |
| Dairənin parıltısı | `.beam-ring-glow` | 36–94% |
| Dalğa | `.beam-ripple` | 50–90% |

- Bütün path-lərdə `pathLength={1}` var, ona görə uzunluqları fərqli olsa da, sürətləri uyğunlaşır.
- Yumşaq quyruq 9 üst-üstə qatdan yaranır (`slices`), uzun və solğundan qısa və parlağa.
- Parıltı: SVG `feGaussianBlur`, `stdDeviation="5"`.
- Rənglər: `#4dbdc6` (parıltı), `#8fdbe1` (işıq), `#7fd0d7` (dairə).
- Boz xətlər və ikonlar `integration.webp` şəklindədir, SVG onun üstündədir (`viewBox 455×348`). Şəkil dəyişsə, path-lər də dəyişməlidir.
- İdeya Magic UI-ın [Animated Beam](https://magicui.design/docs/components/animated-beam) komponentindəndir, kod sıfırdan yazılıb.

### 3.10 Knowledge Base kursorları

- "Search API docs": `.wander-a`, 11s. "Search Payments": `.wander-b`, 13s.
- Hər ikisi sonsuz, `cubic-bezier(0.45, 0.05, 0.55, 0.95)`. Müddətlər qəsdən fərqlidir ki, hərəkət təkrarlanan görünməsin.

### 3.11 Start accepting payments

- `.orbit` bütün qrupu 120s-də 360° fırladır, `linear`, sonsuz.
- `.orbit-item` hər loqonu eyni sürətlə əksinə fırladır, ona görə loqolar düz qalır.
- `--orbit-delay`: mobildə `-30s`, desktop-da `0s`.
- "Get Started" oxu hover və fokusda -45° dönür, 300ms.

### 3.12 FAQ

- Nativ `<details>`, JS yoxdur. Hamısı bağlı başlayır.
- `::details-content` hündürlüyü `0`-dan `auto`-ya, 0.3s `ease-out` (`interpolate-size: allow-keywords`).
- Ox 180° dönür, 300ms.

### 3.13 Footer

Əvvəl panel gəlir, sonra `.reveal-step` ilə: loqo və əlaqə (0), dörd sütun (1–4), mağaza düymələri (5), alt sətir (6).

## 4. Digər səhifələr

Müddətlər saniyə ilədir. `useCycle` yalnız element ekranda olanda işləyir. Easing yazılmayıbsa, koda baxın.

### 4.1 About (`about/about.module.css`)

| Yer | Nə baş verir | Texnika və vaxt |
|---|---|---|
| Statistika | Rəqəmlər fırlanıb yerinə oturur | CSS `translate`, 1.3–2.2, gecikmə 0.1, `cubic-bezier(.16,1,.3,1)`, bir dəfə |
| Our achievements | Çarx növbəti mərhələyə dönür, mətn dəyişir | React state + `rotate` keçidi 1.1, hər 4.2-dən bir; mausla üstündə dayanır |
| Partners | Kartlar növbə ilə çevrilir | `rotateY`, 15.2-lik dövr, çevrilmə 0.8, hər kart 1 gec |
| Services | Sətir açılır, şəkillər və başlıq yerini alır | `<details name>`, 0.3–0.45 |
| Ödəniş sxemi | İşıq xətlərlə bütün üsullara eyni anda gedir | SVG `stroke-dashoffset`, 5; kursor 12 |
| Xəritə | Aktiv ölkələr və adlar görünür, sonra yüngül tərpənir | `InView` + `.enter`; tərpənmə 6 |

### 4.2 Pricing və Resources

| Yer | Nə baş verir | Texnika və vaxt |
|---|---|---|
| Hero işıq şüaları | Şəffaflıq 1–0.6 arası | 9, `ease-in-out`, sonsuz |
| Hero 3D şəkli | 32px aşağıdan gəlir | 1.2, `cubic-bezier(.16,1,.3,1)`, bir dəfə |
| Resources, 13 ikon | Qatlar Figma keyframe-ləri ilə hərəkət edir | Inline SVG + CSS, 6-lıq dövr |
| Resources kart sırası | Mausla sürüşdürmə | Pointer Events, `resources/use-drag-scroll.ts` |
| Pricing tabları | Fon rəngi, yumşaq scroll | 0.3 |

### 4.3 Contact və Privacy

| Yer | Nə baş verir | Texnika və vaxt |
|---|---|---|
| Hero-lar | Dalğalar | `LiveWaves` |
| Contact kartları, hover | 3px qalxır, ikon dolu olur | 0.3 |
| Forma xətaları | 4px yuxarıdan gəlir | 0.3, `ease-out` |
| Privacy mündəricatı | Aktiv bəndin rəngi, yumşaq scroll | 0.3 |

### 4.4 Oneclick, CityCard, Mobile app (`products/products.module.css`)

| Yer | Nə baş verir | Texnika və vaxt |
|---|---|---|
| Hero-lar | Telefonlar 140px aşağıdan qalxır | 1.6, `cubic-bezier(.16,1,.3,1)`; ikinci telefon 0.25 gec |
| Hero-lar | Telefon və kart 10px üzür | 9; CityCard kartı 11 |
| CityCard hero | Kart telefonun arxasından çıxır | 1.6, gecikmə 0.55 |
| Oneclick, CityCard | Statistika sətri axır | 90, `linear`, sonsuz |
| Mobile app hero | "200+" sayılır | `requestAnimationFrame`, 2, gecikmə 0.5 |
| Oneclick, CityCard | Üç kart yelpik kimi açılır | `InView`, 1.2 |
| Oneclick: nömrə bağlama | İşarə, rəqəmlər, düymə | 8-lik dövr |
| Oneclick: OTP | Xanalar dolur | `useCycle`, 9 × 0.75 |
| Oneclick: kart seçimi | Kursor kartları gəzir | `useCycle`, 3 × 2.2 |
| CityCard addımları | Bilet əyilir; düymə basılır; Deactive/Active | 3.6; 8; `useCycle` 2 × 3.2 |
| QR kodlar | İşıq zolağı keçir | 3.2, irəli-geri |
| Mobile app: balans | Tablar və sütunlar | `useCycle`, hər 3.4, keçid 0.5 |
| Mobile app: payout | Sahələr bir-bir dolur | `useCycle`, 12 × 0.7 |

### 4.5 Solutions səhifələri (`solutions/`)

Hamısının fonunda masaüstündə `LiveWaves` var (`public/solutions/shared/waves.svg`, şəffaflıq 0.29).

| Səhifə | Nə baş verir | Texnika və vaxt |
|---|---|---|
| Dashboard, Invoices | Kursor kartları gəzir, aktiv kart 1.167 dəfə böyüyür | `useCycle`, addım 1.9, keçid 0.9 |
| Dashboard | Qrafikin sütunları qalxır, sonra izah çıxır | CSS, 7 |
| Invoices | Cədvəl sətirləri açılır | CSS, 7 |
| Create an invoice, Bulk invoice | Fayl gətirilir, 0–100% dolur | CSS `@property`, 8.4 |
| Create an invoice, Bulk invoice | Mesajlar bir-bir çıxır | CSS, 8; fon loqosu 14 |
| Transactions | Detallar iki tərəfdən gəlir | CSS, 7 |
| Transactions | Refund təsdiqlənir, uğur mesajı çıxır | CSS, 7.5 |
| QR Payments | Forma sahələri dolur | `useCycle`, 6 × 1.1 |
| Payout | Forma dolur, uğur pəncərəsinə çevrilir | `useCycle`, 9 × 0.95 |
| Payout | Bank və kart seçimi | `useCycle`, 7 × 1.2 |
| Wallet | Kursor merchant-ları gəzir | `useCycle`, 4 × 2 |
| Delivery PayLink | Kursor pinə klikləyir; kuryer yolla gedir | CSS, 6; 9 |
| Terminal Payments | Mesajlar gəlir; terminal yığılır | `useCycle`, 5 × 1.3; 7 × 1 |

## 5. Reduced motion

`prefers-reduced-motion: reduce` olanda:

- Sonsuz CSS animasiyaları, dalğalar, çat, demo ekranlar və scroll girişləri işləmir. Məzmun son vəziyyətində görünür.
- Hero videosu dayanır.
- Qısa hover və vəziyyət keçidləri (header fonu, oxlar, karusel nöqtələri) və karuselin yumşaq scroll-u qalır.

## 6. Brauzer dəstəyi

Aşağıdakılar yeni CSS imkanlarıdır. Hədəf brauzerlər üçün caniuse.com-da yoxlayın.

| İmkan | Harada | Dəstək olmasa |
|---|---|---|
| `::details-content`, `interpolate-size` | FAQ | FAQ işləyir, animasiyasız açılır |
| `linear()` easing | Support çatı | Mesajlar keçidsiz görünür |
| `@starting-style` | Solutions menyusu | Menyu animasiyasız açılır |
| `tan(atan2())` ilə ölçüsüz nisbət, `cqw` | About, International kartları | Sxem və xəritə kartın ölçüsünə uyğunlaşmır |
| `corner-shape` (`smooth-*`) | Kartların küncləri | Adi yumru künc görünür |

**Yoxlanılıb:** Chrome, desktop. Homepage-in ölçülən bölmələrində təxminən 120 fps, Resources-də 117, Transactions-da 103. Qalan səhifələrdə kadr sürəti ayrıca ölçülməyib.

**Yoxlanılmayıb:** Safari, Firefox, real telefonlar. Su dalğası və işıq xətlərinin son variantı mobil ölçüdə ayrıca sınanmayıb.

## 7. Başqa səhifəyə və ya layihəyə köçürəndə

1. `globals.css`-dən lazım olan `@keyframes`, class-lar və `prefers-reduced-motion` bloku birlikdə köçürülməlidir.
2. `<ScrollReveal />` hər səhifənin öz `page.tsx`-ində olmalıdır. O, elementləri yalnız mount olanda axtarır, `layout.tsx`-ə qoyulsa, səhifə dəyişəndə yeni elementləri tapmayacaq.
3. Yeni sonsuz animasiya əlavə edəndə onu reduced motion siyahısına da yazın.
4. Adsız `animation: 5.2s ease-in-out infinite` yazmayın. Build zamanı CSS optimizatoru bunu `animation: none`-a çevirdi. `animation-duration` və digərlərini ayrıca yazın.
5. `.beam*` class adları reduced motion-da `[class*="beam"]` ilə tutulur, "beam" sözünü başqa class-larda işlətməyin.
