# Splash Time Pool Service Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from clean, professional service websites with a focus on trust and reliability. The design emphasizes visual appeal through water-themed aesthetics while maintaining utility for lead generation.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Deep Ocean Blue: 210 85% 25% (headers, primary buttons)
- Crystal Blue: 200 75% 45% (accent elements, links)
- Aqua Fresh: 180 65% 55% (highlights, hover states)

**Supporting Colors:**
- Clean White: 0 0% 98% (backgrounds, text areas)
- Soft Gray: 210 15% 85% (subtle backgrounds, borders)
- Deep Navy: 220 90% 15% (text, footer)

**Gradients**: Subtle blue-to-aqua gradients for hero overlay and section transitions, creating depth without overwhelming content.

### Typography
**Primary Font**: Poppins (Google Fonts) - modern, clean, highly readable
- Headers: Poppins 600-700 (Bold/Semi-bold)
- Body text: Poppins 400-500 (Regular/Medium)
- Accent text: Poppins 300 (Light)

### Layout System
**Spacing**: Tailwind units of 4, 6, 8, 12, 16 for consistent rhythm
- Section padding: py-16, px-6
- Component spacing: gap-8, space-y-6
- Container max-width: max-w-6xl

### Component Library

**Header**: Fixed navigation with company logo/name, transparent background with blur effect over hero
**Hero Section**: Full-viewport height with pool background image, centered content with gradient overlay
**Service Cards**: Clean white cards with subtle shadows, blue accent borders, icon placeholders
**Contact Form**: Minimal design with blue focus states, rounded inputs
**Buttons**: Primary (solid blue), Secondary (outline with blur background when over images)

### Images
**Hero Image**: Large full-width background image using the provided pool photo, with dark gradient overlay (opacity 40%) for text readability
**Service Icons**: Use Heroicons for clean, consistent iconography throughout services section

### Responsive Design
**Mobile-first approach**: Single column layout on mobile, expanding to grid layouts on tablet/desktop
**Breakpoints**: Focus on sm (640px) and lg (1024px) for key layout shifts

### Visual Hierarchy
**Section Flow**: Header → Hero → About → Services → Contact
**Contrast Strategy**: High contrast between blue elements and white backgrounds, ensuring accessibility
**Whitespace**: Generous spacing between sections for clean, professional appearance

This design creates a trustworthy, professional presence that converts visitors into customers through clear messaging and easy contact options.