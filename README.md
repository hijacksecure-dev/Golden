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
│   ├── Navbar.tsx       # Navigation with logo
│   ├── MobileMenu.tsx   # Slide-out mobile drawer
│   ├── Hero.tsx         # Full-viewport hero section
│   ├── Gallery.tsx      # Horizontal carousel of haircuts
│   ├── ServiceGrid.tsx  # Services menu grid
│   ├── AboutSection.tsx # About/Vibe section with barber photo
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
├── public/
│   ├── logo.png         # Golden Cuts RVA logo
│   ├── barber.png       # Barber profile photo
│   └── haircut-*.png    # Gallery images (1-5)
└── package.json
```

## Features

- **Mobile-First Design:** Optimized for touch devices with 44x44px tap targets
- **Responsive Layouts:** Single column (mobile) → 2-3 columns (desktop)
- **Logo in Navigation:** Golden Cuts RVA logo displayed in header
- **Horizontal Gallery Carousel:** Swipeable gallery of haircut photos
- **Smooth Animations:** Framer Motion with reduced motion support
- **Form Validation:** React Hook Form + Zod schema validation
- **SEO Optimized:** Full meta tags, Open Graph, JSON-LD schema
- **Accessibility:** WCAG AA compliant, ARIA labels, focus states
- **Square Booking Integration:** Book Now links to Square site

## Business Hours

- Sunday: Closed
- Monday: Closed
- Tuesday: 9:00am - 1:00pm, 1:30pm - 5:00pm
- Wednesday: 12:00pm - 5:00pm
- Thursday: 9:00am - 1:00pm, 1:30pm - 5:00pm
- Friday: 9:00am - 1:00pm, 1:30pm - 5:00pm
- Saturday: 9:00am - 2:00pm

## Services

- Adult Haircut - $35.00 (30 min)
- Haircut & Goatee Trim - $40.00 (30 min)
- Haircut & Beard Trim - $50.00 (45 min)
- Haircut, Shampoo & Condition - $45.00 (45 min)
- Kids' Haircut - $30.00 (30 min)
- Beard Trim - $25.00 (15 min)
- Shampoo & Condition - $15.00 (15 min)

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

- `components/ContactBar.tsx` - Phone number
- `components/Footer.tsx` - Contact details, social links
- `components/MobileContactActions.tsx` - Phone number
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

- [ ] Update phone number (currently placeholder)
- [ ] Update email address
- [ ] Verify social media links
- [ ] Add favicon
- [ ] Connect to actual domain (Route 53)

## Booking

All "Book Now" buttons link to: https://goldencutsrva.square.site/

## License

Private - Golden Cuts RVA
