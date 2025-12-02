# 🚀 Quick Start Guide

## Installation (First Time)

```bash
cd gen-z-challenge
npm install
```

## Development

```bash
npm run dev
```

Open browser to: **http://localhost:5173/**

## Production Build

```bash
npm run build
npm run preview
```

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |

## Testing Interactive Features

### 1. Navbar
- Resize browser to see hamburger menu
- Click hamburger to open/close
- Press **ESC** to close menu

### 2. Hero CTA
- Click **"Get In Touch"** button
- Opens contact modal

### 3. Feature Cards
- Click **"Learn More"** on any card
- Expands to show details
- Click **"Show Less"** to collapse

### 4. Carousel
- Click **Previous/Next** buttons
- Use **Arrow Keys** (← →)
- Swipe on touch devices
- Click **indicators** to jump to slide

### 5. Contact Form
- Click **"Get In Touch"** in hero
- Fill out form
- Submit to see validation
- Valid submission shows success message

## Project Structure

```
src/
├── components/       # All UI components
│   ├── Navbar/
│   ├── Hero/
│   ├── Features/
│   ├── Carousel/
│   ├── Modal/
│   └── Footer/
├── hooks/           # Custom React hooks
├── utils/           # Utility functions
├── pages/           # Page components
├── App.tsx          # Root component
└── main.tsx         # Entry point
```

## Key Files

- **README.md** - Full documentation
- **FINAL-REPORT.md** - Project summary
- **DEPLOYMENT.md** - Deployment instructions
- **TESTING-GUIDE.md** - Testing checklist
- **PROJECT-SUMMARY.md** - Detailed overview

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
npx kill-port 5173
npm run dev
```

### Dependencies Not Installing
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
npm cache clean --force
npm install
npm run build
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Accessibility Testing

- **Tab** through all elements
- **Enter/Space** to activate buttons
- **ESC** to close modals/menus
- **Arrow Keys** for carousel
- Test with screen reader

## Performance Tips

- Run Lighthouse audit in Chrome DevTools
- Check Network tab for load times
- Verify no console errors
- Test on slow 3G connection

## Need Help?

1. Check **README.md** for detailed instructions
2. Review **TESTING-GUIDE.md** for feature testing
3. See **DEPLOYMENT.md** for deployment steps
4. Read **PROJECT-SUMMARY.md** for overview

---

**Ready to explore!** 🎉

**Development Server**: http://localhost:5173/
**Production Preview**: http://localhost:4173/
