# APEX AQUAIR — Next.js + TypeScript + Tailwind

## Lancer
```bash
npm install
cp .env.example .env.local   # puis remplis SMTP_PASS (mot de passe d'application Gmail)
npm run dev                  # http://localhost:3000
```

## Médias (optionnels, dans /public)
- `top-bg.mp4`   : vidéo de fond (en-tête + hero). Si absent, le dégradé s'affiche.
- `hero-sav.jpg` : image de secours (poster de la vidéo)
- `logo.png`     : logo. Si absent, le badge « AA » s'affiche.

## Structure
- `lib/i18n.ts`        : textes FR / EN / RU / AR (RTL auto pour l'arabe)
- `lib/equipment.ts`   : liste des équipements, gaz, téléphone, e-mail
- `components/`        : TopStage, InfoSections, RequestForm, Footer
- `app/api/request`    : route qui envoie le formulaire par e-mail (Nodemailer) avec photos

## Déploiement
Vercel : ajoute SMTP_USER, SMTP_PASS, MAIL_TO dans Environment Variables.
Note : Vercel limite le corps des requêtes à ~4,5 Mo ; 3 photos de téléphone peuvent le dépasser.
Si besoin, compresse les photos côté client avant l'envoi.
