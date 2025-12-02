# Testing Guide

## Manual Testing Checklist

### 1. Navbar Testing

#### Desktop (>768px)
- [ ] Navbar is sticky (stays at top when scrolling)
- [ ] All navigation links are visible
- [ ] Hover effects work on links
- [ ] Clicking links scrolls to correct sections
- [ ] Focus states are visible when tabbing
- [ ] Logo is clickable and returns to top

#### Mobile (<768px)
- [ ] Hamburger menu icon is visible
- [ ] Clicking hamburger opens menu with slide animation
- [ ] Menu slides in from right
- [ ] Backdrop appears behind menu
- [ ] Clicking backdrop closes menu
- [ ] Clicking menu link closes menu and navigates
- [ ] ESC key closes menu
- [ ] Focus is trapped within open menu
- [ ] Body scroll is prevented when menu is open

### 2. Hero Section Testing

- [ ] Hero section is visible and centered
- [ ] Headline text is readable and properly sized
- [ ] Gradient text effect is visible
- [ ] Background shapes are animated (floating)
- [ ] "Get In Touch" button is visible and styled
- [ ] Clicking "Get In Touch" opens contact modal
- [ ] "Explore Features" link scrolls to features section
- [ ] Illustration is visible on desktop (hidden on mobile)
- [ ] All animations play smoothly on page load

### 3. Features Section Testing

#### Feature Cards
- [ ] 4 feature cards are displayed
- [ ] Cards are in grid layout (1 column mobile, 2 columns desktop)
- [ ] Icons are visible and properly colored
- [ ] Hover effect elevates card on desktop
- [ ] Gradient border appears on hover
- [ ] "Learn More" button is visible on each card

#### Expandable Content
- [ ] Clicking "Learn More" expands card
- [ ] Button text changes to "Show Less"
- [ ] Arrow icon rotates 180 degrees
- [ ] Additional content slides down smoothly
- [ ] Clicking "Show Less" collapses content
- [ ] Pressing Enter/Space on button toggles expansion
- [ ] Multiple cards can be expanded simultaneously
- [ ] aria-expanded attribute updates correctly

### 4. Carousel Testing

#### Navigation
- [ ] 3 slides are available
- [ ] Previous button navigates to previous slide
- [ ] Next button navigates to next slide
- [ ] Carousel wraps around (last → first, first → last)
- [ ] Slide indicators show current slide
- [ ] Clicking indicator navigates to that slide
- [ ] Active indicator is highlighted

#### Keyboard Navigation
- [ ] Left arrow key goes to previous slide
- [ ] Right arrow key goes to next slide
- [ ] Tab key focuses navigation buttons
- [ ] Enter/Space activates focused button

#### Touch/Swipe (Mobile/Tablet)
- [ ] Swiping left goes to next slide
- [ ] Swiping right goes to previous slide
- [ ] Swipe animation is smooth

#### Accessibility
- [ ] Screen reader announces slide number
- [ ] ARIA attributes are correct
- [ ] Focus states are visible

### 5. Contact Modal Testing

#### Opening/Closing
- [ ] Modal opens when clicking "Get In Touch" in hero
- [ ] Modal appears with fade-in animation
- [ ] Backdrop appears behind modal
- [ ] Clicking backdrop closes modal
- [ ] Clicking X button closes modal
- [ ] Pressing ESC key closes modal
- [ ] Body scroll is prevented when modal is open
- [ ] Focus moves to first input when modal opens

#### Form Validation
- [ ] Submitting empty form shows all error messages
- [ ] Name field: Shows error if empty
- [ ] Name field: Shows error if less than 2 characters
- [ ] Email field: Shows error if empty
- [ ] Email field: Shows error if invalid format
- [ ] Message field: Shows error if empty
- [ ] Message field: Shows error if less than 10 characters
- [ ] Error messages appear inline below fields
- [ ] Error messages are red/highlighted
- [ ] Errors clear when user starts typing

#### Form Submission
- [ ] Valid form can be submitted
- [ ] Submit button shows "Sending..." during submission
- [ ] Submit button is disabled during submission
- [ ] Success message appears after submission
- [ ] Success icon is displayed
- [ ] Modal auto-closes after 2 seconds on success
- [ ] Form resets after modal closes

#### Accessibility
- [ ] Focus is trapped within modal
- [ ] Tab cycles through form fields
- [ ] Shift+Tab goes backwards
- [ ] Required fields have aria-required
- [ ] Error fields have aria-invalid
- [ ] Error messages have role="alert"
- [ ] Modal has role="dialog" and aria-modal="true"

### 6. Footer Testing

- [ ] Footer is at bottom of page
- [ ] Logo and tagline are visible
- [ ] Quick links are clickable and navigate correctly
- [ ] Social icons are visible
- [ ] Social icons have hover effects
- [ ] Copyright year is current
- [ ] Footer is responsive (stacks on mobile)

### 7. Responsive Design Testing

#### Mobile (320px - 767px)
- [ ] All content is readable
- [ ] No horizontal scroll
- [ ] Touch targets are at least 44x44px
- [ ] Hamburger menu works
- [ ] Cards stack vertically
- [ ] Typography scales appropriately
- [ ] Images/illustrations are hidden or scaled

#### Tablet (768px - 1023px)
- [ ] Layout adjusts to 2-column grid
- [ ] Navigation shows full menu
- [ ] Cards display in 2 columns
- [ ] Spacing is appropriate

#### Desktop (1024px+)
- [ ] Content is centered with max-width
- [ ] Hover effects work
- [ ] All features are visible
- [ ] Layout is balanced

### 8. Accessibility Testing

#### Keyboard Navigation
- [ ] Tab key moves through all interactive elements
- [ ] Focus order is logical
- [ ] Focus indicators are visible (3px teal outline)
- [ ] Enter/Space activates buttons and links
- [ ] ESC closes modals and menus
- [ ] No keyboard traps (except intentional focus traps)

#### Screen Reader Testing
- [ ] Page has proper heading hierarchy (h1 → h2 → h3)
- [ ] Images have alt text or aria-hidden
- [ ] Links have descriptive text
- [ ] Buttons have aria-labels where needed
- [ ] Form fields have associated labels
- [ ] Error messages are announced
- [ ] Modal opening is announced
- [ ] Carousel slide changes are announced

#### Color Contrast
- [ ] Text meets WCAG AA contrast ratio (4.5:1)
- [ ] Large text meets WCAG AA (3:1)
- [ ] Interactive elements are distinguishable
- [ ] Focus indicators are visible

### 9. Performance Testing

- [ ] Page loads in under 3 seconds
- [ ] Animations are smooth (60fps)
- [ ] No layout shifts during load
- [ ] Images load progressively
- [ ] No console errors
- [ ] No console warnings

#### Lighthouse Audit
Run Lighthouse in Chrome DevTools:
- [ ] Performance: 90+
- [ ] Accessibility: 95+
- [ ] Best Practices: 90+
- [ ] SEO: 90+

### 10. Browser Compatibility

Test in multiple browsers:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

### 11. SEO Testing

- [ ] Page has title tag
- [ ] Page has meta description
- [ ] Open Graph tags are present
- [ ] HTML has lang attribute
- [ ] Heading hierarchy is correct
- [ ] Links have descriptive text
- [ ] Images have alt text

## Automated Testing (Optional)

If you want to add automated tests, here's a starter:

### Install Testing Libraries

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event vitest jsdom
```

### Example Test (src/utils/validators.test.ts)

```typescript
import { describe, it, expect } from 'vitest';
import { validateEmail, validateRequired } from './validators';

describe('validateEmail', () => {
  it('returns error for empty email', () => {
    expect(validateEmail('')).toBe('Email is required');
  });

  it('returns error for invalid email', () => {
    expect(validateEmail('invalid')).toBe('Please enter a valid email address');
  });

  it('returns null for valid email', () => {
    expect(validateEmail('test@example.com')).toBeNull();
  });
});

describe('validateRequired', () => {
  it('returns error for empty value', () => {
    expect(validateRequired('', 'Name')).toBe('Name is required');
  });

  it('returns null for valid value', () => {
    expect(validateRequired('John', 'Name')).toBeNull();
  });
});
```

### Run Tests

```bash
npm run test
```

## Bug Reporting Template

If you find issues, report them with:

```
**Bug Description:**
[Clear description of the issue]

**Steps to Reproduce:**
1. Go to...
2. Click on...
3. See error...

**Expected Behavior:**
[What should happen]

**Actual Behavior:**
[What actually happens]

**Environment:**
- Browser: [e.g., Chrome 120]
- OS: [e.g., Windows 11]
- Screen Size: [e.g., 1920x1080]
- Device: [e.g., Desktop, iPhone 14]

**Screenshots:**
[If applicable]
```

---

**Happy Testing!** ✅
