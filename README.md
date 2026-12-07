# DIKSHIT ENTERPRISES — Website

Static website (HTML/CSS/JS) + Admin panel + Supabase backend.
Domain-independent: kisi bhi host (Vercel / Netlify / cPanel) par as-is chalegi — saare paths relative hain.

## Files
| File | Kaam |
|---|---|
| `index.html` | Public landing page (Home, About, Services, With/Without Material, Projects, Gallery, Quotation, Contact) |
| `admin.html` | Admin panel — enquiries, profile, contact, services, projects/gallery, banners, testimonials, SEO |
| `config.js` | Supabase URL + anon key yahan |
| `assets/store.js` | Data layer (Supabase ya demo localStorage) |
| `assets/logo.png`, `logo-mark.png`, `favicon.png` | Owner ka logo (background transparent kiya hua) |
| `supabase/schema.sql` | Tables + RLS + storage bucket |
| `robots.txt`, `sitemap.xml` | SEO — domain milne par `YOUR-DOMAIN` replace karna |

## Demo mode
`config.js` khali ho to site demo mode mein chalti hai (top par peela bar). Admin bina login khulta hai, data sirf usi browser mein save hota hai.
**Live ke liye Supabase zaroori hai** — warna customer ki quotation request admin tak nahi pahunchegi.

## Go-live steps
1. Supabase par naya project banao → SQL Editor → `supabase/schema.sql` run karo.
2. Authentication → Providers → Email → **"Allow new users to sign up" OFF**.
3. Authentication → Users → **Add user** (admin email + password).
4. Project Settings → API se URL + anon key copy karke `config.js` mein daalo.
5. GitHub repo mein push → Vercel par import (framework: "Other", koi build command nahi).
6. `yoursite/admin.html` par login → sample projects delete karke asli photos daalo.
7. WhatsApp number **verify hone ke baad** Admin → Contact mein daalo (tab hi WhatsApp button dikhega).
8. Domain lene ke baad: `robots.txt` + `sitemap.xml` mein domain daalo, Google Search Console mein submit karo.

## Content rules (built-in)
- Established year / experience fields khali = website par nahi dikhte.
- Testimonials list khali = section hidden. Sirf asli reviews.
- Sample images par "SAMPLE · NOT ACTUAL PROJECT" label + notice auto dikhta hai.
- Koi fake address / map / ISO claim / project count nahi.

## SEO
Default title, description, keywords, Open Graph aur JSON-LD (GeneralContractor, Bhopal) `index.html` ke `<head>` mein hain.
Admin → SEO se badlav JS se apply hote hain; final text `<head>` mein bhi update kar dena taaki har crawler ko dikhe.

---
Made by Arjun Ahirwar
