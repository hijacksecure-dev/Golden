# Golden Cuts RVA

Premium barbershop marketing website for Golden Cuts RVA in Glen Allen, Virginia.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd /Users/johnnyclejel/Desktop/goldencutsrva
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
goldencutsrva/
├── app/
│   ├── globals.css      # Global styles, CSS variables
│   ├── layout.tsx       # Root layout with SEO metadata
│   └── page.tsx         # Homepage
├── components/
│   ├── ui/              # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── ServiceCard.tsx
│   ├── Navbar.tsx       # Navigation with glassmorphism
│   ├── MobileMenu.tsx   # Slide-out mobile drawer
│   ├── Hero.tsx         # Full-viewport hero section
│   ├── ServiceGrid.tsx  # Services menu grid
│   ├── AboutSection.tsx # About/Vibe section
│   ├── ContactBar.tsx   # Contact form + info
│   ├── MobileContactActions.tsx # Sticky mobile action bar
│   └── Footer.tsx       # Site footer
├── hooks/
│   ├── useScrollPosition.ts
│   ├── useMediaQuery.ts
│   └── useMobileDetect.ts
├── lib/
│   ├── animations.ts    # Framer Motion variants
│   └── utils.ts         # Utility functions
└── public/              # Static assets
```

## Features

- **Mobile-First Design:** Optimized for touch devices with 44x44px tap targets
- **Responsive Layouts:** Single column (mobile) → 2-3 columns (desktop)
- **Glassmorphism Navbar:** Transparent → frosted glass on scroll
- **Smooth Animations:** Framer Motion with reduced motion support
- **Form Validation:** React Hook Form + Zod schema validation
- **SEO Optimized:** Full meta tags, Open Graph, JSON-LD schema
- **Accessibility:** WCAG AA compliant, ARIA labels, focus states

## Customization

### Brand Colors

Edit `tailwind.config.ts` to change the color scheme:

```typescript
colors: {
  brass: {
    DEFAULT: '#C5A54E', // Primary accent
    light: '#D4B85A',   // Hover states
    dark: '#A68A3A',    // Active states
  },
}
```

### Contact Information

Update the following files with real business info:

- `components/ContactBar.tsx` - Phone, address, hours
- `components/Footer.tsx` - Contact details, social links
- `components/MobileContactActions.tsx` - Phone number, booking URL
- `app/layout.tsx` - JSON-LD schema data

## Deployment

### AWS Amplify

1. Push code to a Git repository
2. Connect repository to AWS Amplify
3. Configure build settings (Next.js preset)
4. Deploy

### Build Command

```bash
npm run build
```

## TODO Before Launch

- [ ] Add real phone number
- [ ] Add actual business hours
- [ ] Add hero background image
- [ ] Add shop photos
- [ ] Set up booking platform integration
- [ ] Configure contact form backend (email service)
- [ ] Add favicon and OG image
- [ ] Connect to actual domain (Route 53)

## License

Private - Golden Cuts RVA
