# Component Hierarchy

## Visual Structure

```
App
└── Landing
    ├── Skip Link (Accessibility)
    ├── Navbar
    │   ├── Logo
    │   ├── Desktop Links
    │   ├── Hamburger Button
    │   └── Mobile Menu (conditional)
    │       ├── Backdrop
    │       └── Menu Panel
    │           └── Mobile Links
    │
    ├── Main Content
    │   ├── Hero
    │   │   ├── Animated Background Shapes
    │   │   ├── Content
    │   │   │   ├── Title (with gradient)
    │   │   │   ├── Description
    │   │   │   └── CTA Buttons
    │   │   │       ├── "Get In Touch" (opens modal)
    │   │   │       └── "Explore Features" (scroll link)
    │   │   └── Illustration (SVG)
    │   │
    │   ├── Features
    │   │   ├── Header
    │   │   │   ├── Title
    │   │   │   └── Subtitle
    │   │   └── Grid
    │   │       └── FeatureCard (x4)
    │   │           ├── Icon (SVG)
    │   │           ├── Title
    │   │           ├── Description
    │   │           ├── Toggle Button
    │   │           └── Expandable Details (conditional)
    │   │
    │   └── Carousel
    │       ├── Title
    │       ├── Wrapper
    │       │   ├── Previous Button
    │       │   ├── Slides Container
    │       │   │   └── Slide (animated)
    │       │   │       └── Content
    │       │   │           ├── Title
    │       │   │           └── Description
    │       │   └── Next Button
    │       ├── Indicators
    │       └── Screen Reader Announcement
    │
    ├── Footer
    │   ├── Container
    │   │   ├── Brand Section
    │   │   │   ├── Logo
    │   │   │   └── Tagline
    │   │   ├── Navigation
    │   │   │   ├── Heading
    │   │   │   └── Links
    │   │   └── Social
    │   │       ├── Heading
    │   │       └── Social Links
    │   └── Bottom
    │       └── Copyright
    │
    └── ContactModal (conditional)
        ├── Overlay (backdrop)
        └── Modal Container
            ├── Close Button
            └── Content
                ├── Success State (conditional)
                │   ├── Success Icon
                │   ├── Title
                │   └── Message
                └── Form State (conditional)
                    ├── Title
                    ├── Description
                    └── Form
                        ├── Name Field
                        │   ├── Label
                        │   ├── Input
                        │   └── Error Message (conditional)
                        ├── Email Field
                        │   ├── Label
                        │   ├── Input
                        │   └── Error Message (conditional)
                        ├── Subject Field
                        │   ├── Label
                        │   └── Select
                        ├── Message Field
                        │   ├── Label
                        │   ├── Textarea
                        │   └── Error Message (conditional)
                        ├── Submit Button
                        └── API Error (conditional)
```

## Component Props Flow

### Landing → Hero
```typescript
<Hero onCTAClick={openModal} />
```

### Landing → ContactModal
```typescript
<ContactModal 
  isOpen={isModalOpen} 
  onClose={closeModal} 
/>
```

### Features → FeatureCard
```typescript
<FeatureCard
  icon={ReactNode}
  title={string}
  description={string}
  details={string}
  index={number}
/>
```

## State Management

### Global State (Landing)
- `isModalOpen` - Controls contact modal visibility

### Local State (Components)

**Navbar:**
- `isMenuOpen` - Mobile menu visibility

**FeatureCard:**
- `isExpanded` - Card expansion state

**Carousel:**
- `currentIndex` - Active slide index
- `direction` - Animation direction

**ContactModal:**
- `formData` - Form field values
- `formErrors` - Validation errors
- `submitSuccess` - Submission state

## Custom Hooks Usage

### useToggle
Used in:
- Navbar (mobile menu)
- FeatureCard (expansion)
- Landing (modal)

### useFetch
Used in:
- ContactModal (form submission)

### useFocusTrap
Used in:
- Navbar (mobile menu)
- ContactModal (dialog)

## Data Flow

```
User Action → Component State → UI Update
     ↓
  Handler Function
     ↓
  State Update (useState)
     ↓
  Re-render
     ↓
  Animation (Framer Motion)
```

## Event Handlers

### Navbar
- `toggleMenu()` - Toggle mobile menu
- `closeMenu()` - Close mobile menu
- `handleEscape()` - ESC key handler

### Hero
- `onCTAClick()` - Open contact modal

### FeatureCard
- `toggleExpanded()` - Toggle card expansion
- `handleKeyDown()` - Keyboard handler

### Carousel
- `nextSlide()` - Navigate to next
- `prevSlide()` - Navigate to previous
- `goToSlide(index)` - Jump to specific slide
- `handleKeyDown()` - Arrow key handler
- `onDragEnd()` - Swipe handler

### ContactModal
- `handleChange()` - Input change handler
- `handleSubmit()` - Form submission
- `validateForm()` - Validation logic
- `handleEscape()` - ESC key handler
- `onClose()` - Close modal

## Styling Architecture

```
Global Styles (index.css)
├── CSS Custom Properties
├── Reset Styles
├── Base Styles
└── Utility Classes

Component Styles (*.css)
├── Component-specific styles
├── Responsive breakpoints
├── Hover/Focus states
└── Animations
```

## Animation Layers

1. **Page Load** - Hero entrance, feature cards stagger
2. **Scroll** - Feature cards appear on scroll
3. **Hover** - Card elevation, button effects
4. **Click** - Modal open/close, menu slide
5. **Background** - Floating shapes (continuous)

## Accessibility Tree

```
Document
├── Skip Link (hidden until focused)
├── Banner (header)
│   └── Navigation
│       ├── Logo (link)
│       ├── Menu (list)
│       └── Hamburger (button)
├── Main
│   ├── Hero (section)
│   │   ├── Heading (h1)
│   │   └── Buttons
│   ├── Features (section)
│   │   ├── Heading (h2)
│   │   └── Articles (feature cards)
│   │       ├── Heading (h3)
│   │       └── Button (toggle)
│   └── Carousel (section)
│       ├── Heading (h2)
│       ├── Buttons (navigation)
│       └── Slides (group)
├── Footer (contentinfo)
│   ├── Navigation
│   └── Links
└── Dialog (modal, conditional)
    ├── Heading (h2)
    └── Form
        ├── Fields (with labels)
        └── Button (submit)
```

---

**Component Count**: 6 major components + 3 hooks + 1 utility module
**Total Files**: ~25 TypeScript/CSS files
**Lines of Code**: ~2,500+ (including comments)
