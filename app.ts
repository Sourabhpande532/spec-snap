/* ==========================================================================
   Photo Gallery Application Logic
   ========================================================================== */

interface Photo {
    id: number;
    title: string;
    category: string;
    url: string;
    alt: string;
}

// 1. Photo Database (Exactly 20 curated cinematic nature photos)
const photos: Photo[] = [
    // --- Landscapes (5 photos) ---
    {
        id: 1,
        title: "Majestic Mountain Peak",
        category: "Landscapes",
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
        alt: "Three sharp mountain peaks covered in snow under a dramatic blue sky."
    },
    {
        id: 2,
        title: "Autumn Forest Path",
        category: "Landscapes",
        url: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85",
        alt: "A sunlit pathway weaving through tall gold and orange deciduous trees in autumn."
    },
    {
        id: 3,
        title: "Golden Desert Dunes",
        category: "Landscapes",
        url: "https://images.unsplash.com/photo-1509316975850-ff9c5edd0cd9?auto=format&fit=crop&w=1200&q=85",
        alt: "Undulating sand dunes with dramatic sharp shadows casting across golden sand."
    },
    {
        id: 4,
        title: "Snowy Mountain Range",
        category: "Landscapes",
        url: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1200&q=85",
        alt: "A massive, panoramic snowy mountain range under a light blue morning sky."
    },
    {
        id: 5,
        title: "Misty Pine Woods",
        category: "Landscapes",
        url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=85",
        alt: "Sun beams filtering through massive green pine trees shrouded in light fog."
    },

    // --- Water (5 photos) ---
    {
        id: 6,
        title: "Majestic Jungle Waterfall",
        category: "Water",
        url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=85",
        alt: "A powerful double waterfall spilling into a green valley under misty weather."
    },
    {
        id: 7,
        title: "Turquoise Ocean Lagoon",
        category: "Water",
        url: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1200&q=85",
        alt: "A crystal clear tropical lagoon with turquoise water next to a luxurious sandy cove."
    },
    {
        id: 8,
        title: "Alpine Lake Reflection",
        category: "Water",
        url: "https://images.unsplash.com/photo-1439853949127-fa647821ebb0?auto=format&fit=crop&w=1200&q=85",
        alt: "A glassy alpine lake perfectly reflecting steep, grey mountain peaks under clear blue skies."
    },
    {
        id: 9,
        title: "Desert Oasis River",
        category: "Water",
        url: "https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?auto=format&fit=crop&w=1200&q=85",
        alt: "A slow-moving river running through a canyon with yellow autumn foliage along the bank."
    },
    {
        id: 10,
        title: "Secluded Beach Shore",
        category: "Water",
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
        alt: "A wide sandy beach at sunset with soft pastel pink waves rolling onto the sand."
    },

    // --- Atmosphere (5 photos) ---
    {
        id: 11,
        title: "Northern Lights Sky",
        category: "Atmosphere",
        url: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=1200&q=85",
        alt: "Bright emerald-green aurora borealis dancing across a starry night sky above trees."
    },
    {
        id: 12,
        title: "Golden Hour Sunset",
        category: "Atmosphere",
        url: "https://images.unsplash.com/photo-1472214222541-d510753a4707?auto=format&fit=crop&w=1200&q=85",
        alt: "A vibrant sun setting behind green hills, bathing the sky in warm orange and red light."
    },
    {
        id: 13,
        title: "Starry Milkyway Galaxy",
        category: "Atmosphere",
        url: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=1200&q=85",
        alt: "The bright core of the Milky Way galaxy visible as a dusty band of light in a dark night sky."
    },
    {
        id: 14,
        title: "Nebula & Cosmic Stars",
        category: "Atmosphere",
        url: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1200&q=85",
        alt: "A starry deep-space nebula containing purple, red, and blue cosmic gas clouds."
    },
    {
        id: 15,
        title: "Midnight Aurora Dance",
        category: "Atmosphere",
        url: "https://images.unsplash.com/photo-1529963183134-61a90db47eaf?auto=format&fit=crop&w=1200&q=85",
        alt: "Faint green northern lights sweeping across a starry midnight blue sky over distant mountains."
    },

    // --- Macro Photography (5 photos) ---
    {
        id: 16,
        title: "Blooming Wildflowers",
        category: "Macro",
        url: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=1200&q=85",
        alt: "An extremely close up photo of small yellow and white wildflowers in a sunny meadow."
    },
    {
        id: 17,
        title: "Autumn Leaf Veins",
        category: "Macro",
        url: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=85",
        alt: "A backlit macro photograph showing the intricate cellular structure and green-gold veins of a leaf."
    },
    {
        id: 18,
        title: "Dewy Moss & Spores",
        category: "Macro",
        url: "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=1200&q=85",
        alt: "Detailed macro view of tiny forest moss capsules glistening with minuscule early morning dew drops."
    },
    {
        id: 19,
        title: "Wet Vibrant Leaves",
        category: "Macro",
        url: "https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=1200&q=85",
        alt: "A close-up shot of rich green tropical leaves coated in fresh rainwater droplets."
    },
    {
        id: 20,
        title: "Crimson Dahlia Petals",
        category: "Macro",
        url: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=85",
        alt: "A high contrast macro shot focusing on the overlapping, geometric crimson petals of a dahlia."
    }
];

// 2. Global Application State
let visiblePhotos: Photo[] = [...photos]; // Tracks the currently filtered list of photo objects
let currentVisibleIndex: number = 0;    // Index of the active photo within visiblePhotos

// 3. DOM Elements
const galleryGrid = document.getElementById("gallery-grid") as HTMLElement;
const galleryCounter = document.getElementById("gallery-counter") as HTMLElement;
const filterButtons = document.querySelectorAll(".filter-btn") as NodeListOf<HTMLButtonElement>;

// Lightbox DOM Elements
const lightbox = document.getElementById("lightbox") as HTMLElement;
const lightboxOverlay = document.getElementById("lightbox-overlay") as HTMLElement;
const lightboxImg = document.getElementById("lightbox-img") as HTMLImageElement;
const lightboxLoader = document.getElementById("lightbox-loader") as HTMLElement;
const lightboxCategory = document.getElementById("lightbox-category") as HTMLElement;
const lightboxTitle = document.getElementById("lightbox-title") as HTMLElement;

const btnClose = document.getElementById("lightbox-close") as HTMLButtonElement;
const btnPrev = document.getElementById("lightbox-prev") as HTMLButtonElement;
const btnNext = document.getElementById("lightbox-next") as HTMLButtonElement;

// ==========================================================================
// Gallery Initialization & Rendering
// ==========================================================================

function initGallery(): void {
    // Generate Photo Cards
    photos.forEach((photo, globalIndex) => {
        const card = createPhotoCard(photo, globalIndex);
        galleryGrid.appendChild(card);
    });

    // Setup Event Listeners for Filters
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const selectedCategory = btn.getAttribute("data-category") || "all";
            
            // Toggle active styling
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            // Execute filtering
            filterGallery(selectedCategory);
        });
    });

    // Setup Lightbox Event Listeners
    btnClose.addEventListener("click", closeLightbox);
    btnPrev.addEventListener("click", showPrev);
    btnNext.addEventListener("click", showNext);
    lightboxOverlay.addEventListener("click", closeLightbox);

    // Keyboard controls for global navigation
    document.addEventListener("keydown", handleKeyDown);
}

// Helper to generate a single Card DOM Node
function createPhotoCard(photo: Photo, _globalIndex: number): HTMLDivElement {
    const card = document.createElement("div");
    card.className = "photo-card";
    card.setAttribute("data-id", photo.id.toString());
    card.setAttribute("data-category", photo.category);
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View photo: ${photo.title} (${photo.category})`);

    card.innerHTML = `
        <img src="${photo.url}" alt="${photo.alt}" loading="lazy">
        <div class="photo-card-info">
            <span class="photo-card-category">${photo.category}</span>
            <h3 class="photo-card-title">${photo.title}</h3>
        </div>
    `;

    // Swap to a gorgeous SVG fallback if the image fails to load (offline or network block)
    const img = card.querySelector("img") as HTMLImageElement;
    if (img) {
        img.addEventListener("error", () => {
            img.src = getFallbackSvgUrl(photo.title);
        });
    }

    // Click handler to open lightbox
    card.addEventListener("click", () => {
        openLightboxForPhoto(photo.id);
    });

    // Keyboard handler to make it fully focus-accessible
    card.addEventListener("keydown", (e: KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openLightboxForPhoto(photo.id);
        }
    });

    return card;
}

// ==========================================================================
// Gallery Filtering Logic
// ==========================================================================

function filterGallery(category: string): void {
    const cards = galleryGrid.querySelectorAll(".photo-card") as NodeListOf<HTMLElement>;

    if (category === "all") {
        visiblePhotos = [...photos];
        cards.forEach(card => card.classList.remove("hidden"));
    } else {
        visiblePhotos = photos.filter(p => p.category === category);
        cards.forEach(card => {
            if (card.getAttribute("data-category") === category) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    }

    // Update Counter status dynamically
    updateCounterStatus(category);
}

function updateCounterStatus(category: string): void {
    const categoryName = category === "all" ? "nature" : category.toLowerCase();
    const count = visiblePhotos.length;
    galleryCounter.textContent = `Showing ${count} ${categoryName} photo${count === 1 ? "" : "s"}`;
}

// ==========================================================================
// Lightbox Interaction Controller
// ==========================================================================

function openLightboxForPhoto(photoId: number): void {
    // Find the photo's index inside the CURRENTLY VISIBLE set
    const visibleIndex = visiblePhotos.findIndex(p => p.id === photoId);
    if (visibleIndex === -1) return;

    currentVisibleIndex = visibleIndex;
    
    // Set up lightbox DOM and display
    loadLightboxPhoto(visiblePhotos[currentVisibleIndex]);

    // Show Lightbox elements
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    
    // Shift focus to close button for accessibility
    btnClose.focus();
}

function loadLightboxPhoto(photo: Photo): void {
    // Reset image and show loader
    lightboxImg.classList.remove("loaded");
    lightboxLoader.classList.remove("hidden");
    
    // Bind high-quality image URL and details
    lightboxImg.src = photo.url;
    lightboxImg.alt = photo.alt;
    lightboxCategory.textContent = photo.category;
    lightboxTitle.textContent = photo.title;

    // Once image has finished downloading, fade it in and hide loader
    lightboxImg.onload = () => {
        lightboxLoader.classList.add("hidden");
        lightboxImg.classList.add("loaded");
    };

    lightboxImg.onerror = () => {
        lightboxLoader.classList.add("hidden");
        lightboxImg.src = getLightboxFallbackSvgUrl(photo.title, photo.category);
        lightboxImg.classList.add("loaded");
    };
}

function closeLightbox(): void {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");

    // Restore focus to the card that was active
    const activePhoto = visiblePhotos[currentVisibleIndex];
    if (activePhoto) {
        const card = galleryGrid.querySelector(`[data-id="${activePhoto.id}"]`) as HTMLElement;
        if (card) card.focus();
    }
}

// Manual Navigation with Infinite Loop logic (as strictly required)
function showNext(): void {
    if (visiblePhotos.length === 0) return;
    
    // Loop around to first image if currently on the last image
    currentVisibleIndex = (currentVisibleIndex + 1) % visiblePhotos.length;
    loadLightboxPhoto(visiblePhotos[currentVisibleIndex]);
}

function showPrev(): void {
    if (visiblePhotos.length === 0) return;

    // Loop around to last image if currently on the first image
    currentVisibleIndex = (currentVisibleIndex - 1 + visiblePhotos.length) % visiblePhotos.length;
    loadLightboxPhoto(visiblePhotos[currentVisibleIndex]);
}

// Keyboard Event Router (Arrow Keys, Escape)
function handleKeyDown(e: KeyboardEvent): void {
    if (!lightbox.classList.contains("active")) return;

    switch (e.key) {
        case "ArrowRight":
            showNext();
            break;
        case "ArrowLeft":
            showPrev();
            break;
        case "Escape":
            closeLightbox();
            break;
        case "Tab":
            handleAccessibilityTab(e);
            break;
        default:
            break;
    }
}

// Accessibility Focus Trap inside Lightbox Dialog
function handleAccessibilityTab(e: KeyboardEvent): void {
    const focusableElements = lightbox.querySelectorAll('button, [tabindex="0"]') as NodeListOf<HTMLElement>;
    if (focusableElements.length === 0) return;
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) {
        // Tab backwards
        if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
        }
    } else {
        // Tab forwards
        if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
        }
    }
}

// Run application when DOM is ready
document.addEventListener("DOMContentLoaded", initGallery);

// ==========================================================================
// SVG Placeholder Generators for Offline & Error Handling
// ==========================================================================

function getFallbackSvgUrl(title: string): string {
    const svgString = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" fill="none">
  <rect width="100%" height="100%" fill="#121915"/>
  <circle cx="200" cy="185" r="65" fill="#2e7d32" opacity="0.12"/>
  <path d="M70 360 L200 180 L330 360 Z" fill="#2e7d32" opacity="0.4"/>
  <path d="M150 360 L260 210 L370 360 Z" fill="#4caf50" opacity="0.25"/>
  <text x="50%" y="395" dominant-baseline="middle" text-anchor="middle" fill="#a3b2ab" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="16" font-weight="700">Offline Nature View</text>
  <text x="50%" y="420" dominant-baseline="middle" text-anchor="middle" fill="#6b7c74" font-family="Inter, system-ui, sans-serif" font-size="12">${title}</text>
</svg>`;
    
    // Encodes characters properly and converts to robust base64 format
    const base64Svg = btoa(unescape(encodeURIComponent(svgString)));
    return `data:image/svg+xml;base64,${base64Svg}`;
}

function getLightboxFallbackSvgUrl(title: string, category: string): string {
    const svgString = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" fill="none">
  <rect width="100%" height="100%" fill="#0a0f0d"/>
  <circle cx="400" cy="190" r="85" fill="#2e7d32" opacity="0.12"/>
  <path d="M220 370 L400 170 L580 370 Z" fill="#2e7d32" opacity="0.4"/>
  <path d="M330 370 L470 210 L610 370 Z" fill="#4caf50" opacity="0.25"/>
  <text x="50%" y="410" dominant-baseline="middle" text-anchor="middle" fill="#f0f4f2" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="18" font-weight="700">${category} • Offline Mode</text>
  <text x="50%" y="435" dominant-baseline="middle" text-anchor="middle" fill="#a3b2ab" font-family="Inter, system-ui, sans-serif" font-size="14">${title}</text>
</svg>`;
    
    const base64Svg = btoa(unescape(encodeURIComponent(svgString)));
    return `data:image/svg+xml;base64,${base64Svg}`;
}
