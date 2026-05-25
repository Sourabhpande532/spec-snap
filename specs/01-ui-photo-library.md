#  Create a Modern Photo Gallery UI

Build a modern responsive photo gallery similar to the provided information.

---

# 1. Visual Design & Layout

##  Gallery Title
- Display the title:
  - `My Photo Gallery`
- Position the title at the top center of the page
- Use clean modern typography
- Add proper spacing below the heading

---

##  Modern Responsive Grid Layout

- Create a full-width responsive image gallery
- Images should be arranged in a modern masonry/grid layout similar to the reference demo
- Layout should dynamically adapt to different screen sizes

### Desktop
- 4–5 columns

### Tablet
- 2–3 columns

### Mobile
- Single-column layout

---

## Minimal Modern Design

The UI should feel:
- Clean
- Modern
- Elegant
- Minimal

### Styling Requirements
- Consistent spacing between images
- Soft rounded corners on photos
- No heavy borders
- No large shadows
- Smooth alignment throughout the layout

---

## Image Scaling & Cropping

Images must:
- Automatically resize based on screen size
- Maintain aspect ratio
- Use modern cropping techniques

### Required CSS
Use:
- `object-fit: cover`
- Responsive widths/heights
- Smooth scaling behavior

Images should never:
- Stretch
- Appear distorted
- Overflow containers

---

# 2. Photo Content

## Total Images
- Display exactly:
  - `20 nature photos`

---

## Nature Categories

The gallery should include a mix of:

###  Landscapes
- Mountains
- Forests
- Deserts

###  Water
- Waterfalls
- Oceans
- Lakes

### Atmosphere
- Northern lights
- Sunsets
- Starry skies

### Macro Photography
- Flowers
- Leaves
- Moss close-ups

---

##  Image Quality
- Use high-quality modern images
- Images should feel cinematic and aesthetic
- Avoid blurry or low-resolution images

---

#  3. Core Functionality (Lightbox Experience)

##  Fullscreen Lightbox View

When the user clicks any image:

- Open image in fullscreen/lightbox mode
- Dark overlay background should appear
- Selected image should appear centered on screen
- Display image in larger/high-quality format

---

##  Manual Navigation

### Right Arrow
- Show next image

### Left Arrow
- Show previous image

### Infinite Navigation Loop
Navigation should continue infinitely:

- Clicking "next" on the last image should return to the first image
- Clicking "previous" on the first image should return to the last image

---

## Close Functionality

Users should be able to exit the lightbox by:

- Clicking the close (`×`) button
- Clicking outside the image on the dark overlay

---

#  4. Animations & Interaction

##  Smooth Hover Effects

On image hover:
- Slight zoom effect
- Smooth transition animation
- Pointer cursor

---

## Lightbox Animation

When opening/closing lightbox:
- Smooth fade-in effect
- Smooth fade-out effect
- Avoid abrupt transitions

---

#  5. Technical Constraints (Strict)

##  Vanilla JavaScript Only

Use only:
- HTML
- CSS
- Vanilla JavaScript

###  Do NOT Use
- React
- Bootstrap
- Tailwind
- jQuery
- Any external libraries/frameworks

---

##  Native Browser Features Only

Use built-in browser capabilities only:
- CSS Grid
- Flexbox
- Media Queries
- DOM APIs
- CSS transitions/animations

---

## Zero Dependencies

The project must:
- Work as a standalone application
- Require no installations
- Require no external scripts/packages

---

#  6. Responsiveness

The gallery must work properly on:

- Mobile devices
- Tablets
- Desktop screens

Ensure:
- Proper spacing
- Smooth resizing
- Responsive image scaling
- No broken layouts

---

#  7. Performance Requirements

The UI should:
- Load smoothly
- Scroll smoothly
- Avoid layout shifting
- Maintain fast rendering

---

# 8. Accessibility

Include:
- `alt` text for all images
- Keyboard-accessible navigation
- Visible focus states

---

#  9. Testing Requirements

##  Browser Testing
- Open the app in a web browser
- Verify gallery layout renders correctly

---

##  Lightbox Testing
- Click images
- Ensure lightbox opens correctly
- Verify image displays properly

---

## Navigation Testing
- Test:
  - Next button
  - Previous button
  - Infinite loop navigation

### Important
Navigation buttons should:
- Be compact
- Not oversized
- Not take excessive screen space

---

## Responsive Testing
Check layout on:
- Mobile
- Tablet
- Desktop

Ensure:
- No overlapping elements
- Proper scaling
- Smooth responsiveness

---