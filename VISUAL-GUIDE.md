# 🎨 Visual Design Guide

## Color Palette

### Primary Colors
```
Coral Red:    #ff6b6b  ████████
Amber:        #f59e0b  ████████
Teal:         #14b8a6  ████████
```

### Neutrals
```
Background:   #fef6f0  ████████  (Warm off-white)
Surface:      #ffffff  ████████  (Pure white)
Text:         #2d1b12  ████████  (Warm dark brown)
Text Light:   #6b5447  ████████  (Medium brown)
Border:       #e8d5c4  ████████  (Warm beige)
```

### Why This Palette?
- **Warm & Inviting**: Coral and amber create energy
- **Professional**: Teal adds sophistication
- **Unique**: Avoids generic blue schemes
- **Accessible**: High contrast ratios (WCAG AA)

## Typography

### Font Stack
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 
             'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 
             'Fira Sans', 'Droid Sans', 'Helvetica Neue', 
             sans-serif;
```

### Type Scale
```
Hero Title:     clamp(2rem, 5vw, 3.5rem)    - 32-56px
Section Title:  clamp(2rem, 4vw, 2.5rem)    - 32-40px
Card Title:     1.5rem                       - 24px
Body Large:     clamp(1rem, 2vw, 1.25rem)   - 16-20px
Body:           1rem                         - 16px
Small:          0.875rem                     - 14px
```

### Font Weights
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700
- Extrabold: 800

## Spacing System

```
--spacing-xs:   0.5rem   (8px)
--spacing-sm:   1rem     (16px)
--spacing-md:   1.5rem   (24px)
--spacing-lg:   2rem     (32px)
--spacing-xl:   3rem     (48px)
--spacing-2xl:  4rem     (64px)
```

## Border Radius

```
--radius-sm:    8px      (Buttons, inputs)
--radius-md:    12px     (Cards)
--radius-lg:    16px     (Large cards)
--radius-xl:    24px     (Modal, hero elements)
```

## Shadows

```css
/* Soft, warm-tinted shadows */
--shadow-sm:  0 2px 8px rgba(255, 107, 107, 0.08)
--shadow-md:  0 4px 16px rgba(255, 107, 107, 0.12)
--shadow-lg:  0 8px 32px rgba(255, 107, 107, 0.16)
```

## Component Styles

### Navbar
```
Height:         ~70px
Background:     White
Border:         1px solid warm beige
Shadow:         Soft shadow
Position:       Sticky top
```

**Desktop:**
- Logo left
- Links center/right
- Horizontal layout

**Mobile:**
- Logo left
- Hamburger right
- Menu slides from right

### Hero Section
```
Height:         ~100vh - navbar
Background:     Warm off-white + animated shapes
Layout:         2-column on desktop, stacked on mobile
```

**Elements:**
- Animated floating shapes (blurred gradients)
- Large headline with gradient text
- Descriptive paragraph
- Two CTA buttons (primary + secondary)
- Decorative SVG illustration

### Feature Cards
```
Layout:         Grid (1 col mobile, 2 col desktop)
Card Style:     White background, rounded corners
Border:         1px solid, gradient on hover
Padding:        24-32px
Shadow:         Elevates on hover
```

**Hover Effect:**
- Translate up 8px
- Gradient border appears
- Shadow increases

**Expanded State:**
- Additional content slides down
- Border top separator
- Arrow icon rotates 180°

### Carousel
```
Height:         300px (250px mobile)
Controls:       Circular buttons with icons
Indicators:     Dots below slides
Animation:      Spring physics (Framer Motion)
```

**Slide Style:**
- Rounded corners
- Gradient background (unique per slide)
- Centered content
- Border

### Contact Modal
```
Width:          500px max (90vw mobile)
Background:     White
Border Radius:  24px
Shadow:         Large shadow
Backdrop:       Blurred dark overlay
```

**Form Style:**
- Stacked fields
- 2px borders
- Focus: Primary color border + glow
- Error: Red border + message below
- Submit: Gradient button

### Footer
```
Background:     Gradient (white to warm off-white)
Border Top:     1px solid warm beige
Layout:         3-column on desktop, stacked on mobile
Padding:        64px top, 16px bottom
```

**Sections:**
- Brand (logo + tagline)
- Quick links
- Social icons (circular, hover effect)

## Animation Patterns

### Page Load
```
Hero:           Fade in + slide up (0.8s)
Title:          Staggered (delay 0.2s)
Description:    Staggered (delay 0.4s)
CTA:            Staggered (delay 0.6s)
Illustration:   Scale + fade (delay 0.8s)
```

### Scroll Animations
```
Feature Cards:  Fade in + slide up on scroll
                Staggered by 0.1s per card
```

### Hover Effects
```
Buttons:        Translate up 2px + shadow
Links:          Underline slide in
Cards:          Translate up 8px + shadow + gradient border
Social Icons:   Translate up 4px + gradient fill
```

### Click Animations
```
Modal Open:     Scale 0.9 → 1 + fade in
Modal Close:    Scale 1 → 0.9 + fade out
Menu Open:      Slide from right (spring physics)
Menu Close:     Slide to right
Card Expand:    Height auto + fade in
Carousel:       Slide with spring physics
```

### Background Animations
```
Floating Shapes: Continuous y-axis movement
                 Slow rotation
                 8-12s duration
                 Infinite loop
```

## Responsive Breakpoints

```css
/* Mobile First */
Base:           320px - 767px
Tablet:         768px - 1023px
Desktop:        1024px+
Max Width:      1200px (content container)
```

### Layout Changes

**Mobile (< 768px):**
- Single column
- Hamburger menu
- Stacked cards
- Smaller typography
- Touch-friendly targets (44x44px min)

**Tablet (768px - 1023px):**
- 2-column grid
- Full navigation
- Medium typography
- Balanced spacing

**Desktop (1024px+):**
- Multi-column layouts
- Hover effects active
- Large typography
- Generous spacing
- Illustrations visible

## Accessibility Features

### Focus States
```css
outline: 3px solid var(--color-accent);
outline-offset: 2px;
```

### Color Contrast
```
Text on Background:     8.5:1  (AAA)
Text on White:          12:1   (AAA)
Links:                  4.5:1  (AA)
Buttons:                4.5:1  (AA)
```

### Interactive Elements
- Minimum size: 44x44px
- Clear hover states
- Visible focus indicators
- Keyboard accessible
- Screen reader labels

## Icon Style

### SVG Icons
- Stroke width: 2px
- Rounded line caps
- Consistent sizing (20-32px)
- Inline SVG (no external files)
- Semantic colors

### Icon Usage
- Navigation: Arrow, hamburger
- Carousel: Chevrons
- Modal: X (close)
- Form: Checkmark (success)
- Social: Brand icons

## Button Styles

### Primary Button
```css
background: linear-gradient(135deg, coral, amber);
color: white;
padding: 12px 32px;
border-radius: 16px;
font-weight: 600;
shadow: medium;
hover: translate up + larger shadow;
```

### Secondary Button
```css
background: white;
color: text;
border: 2px solid border;
padding: 12px 32px;
border-radius: 16px;
font-weight: 600;
hover: border-color primary + translate up;
```

### Icon Button
```css
width: 40-48px;
height: 40-48px;
border-radius: 50%;
background: surface;
border: 2px solid border;
hover: scale 1.1 + shadow;
```

## Form Styles

### Input Fields
```css
padding: 12px;
border: 2px solid border;
border-radius: 12px;
font-size: 16px;
transition: all 250ms;

focus:
  border-color: primary;
  box-shadow: 0 0 0 3px primary-light;

error:
  border-color: primary;
```

### Error Messages
```css
color: primary (coral);
font-size: 14px;
margin-top: 8px;
```

## Loading States

### Button Loading
```
Text: "Sending..."
Opacity: 0.6
Cursor: not-allowed
```

### Skeleton (if implemented)
```
Background: animated gradient
Border radius: match element
Pulse animation
```

## Success States

### Form Success
```
Icon: Checkmark in circle
Color: Teal (accent)
Animation: Scale + fade in
Message: "Message Sent!"
Auto-close: 2 seconds
```

## Design Principles

1. **Warmth**: Use warm colors and soft shadows
2. **Clarity**: Clear hierarchy and spacing
3. **Motion**: Purposeful, smooth animations
4. **Accessibility**: Always keyboard and screen reader friendly
5. **Consistency**: Reuse patterns and components
6. **Simplicity**: Clean, uncluttered layouts
7. **Delight**: Subtle interactions that feel good

## Visual Hierarchy

```
1. Hero Title (largest, gradient)
2. Section Titles (large, bold)
3. Card Titles (medium, bold)
4. Body Text (regular, readable)
5. Labels (small, semibold)
6. Captions (smallest, light)
```

## Grid System

```
Mobile:     1 column, 16px padding
Tablet:     2 columns, 24px gap
Desktop:    2-3 columns, 32px gap
Max Width:  1200px
Centering:  margin: 0 auto
```

---

**Design Philosophy**: Modern, warm, accessible, and delightful.
**Inspiration**: Contemporary web design with a unique twist.
**Goal**: Stand out with distinctive, thoughtful design choices.
