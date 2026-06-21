// ========== Gallery Data ========== 
const galleryData = [
    { id: 1, title: 'Mountain Peak', category: 'nature', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop' },
    { id: 2, title: 'Tech Innovation', category: 'technology', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&h=500&fit=crop' },
    { id: 3, title: 'Sports Car', category: 'cars', image: 'https://images.unsplash.com/photo-1494976866556-6812c9d1c72e?w=500&h=500&fit=crop' },
    { id: 4, title: 'Starfield', category: 'space', image: 'https://images.unsplash.com/photo-1444080748397-f442aa95c3e5?w=500&h=500&fit=crop' },
    { id: 5, title: 'Wild Lion', category: 'animals', image: 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=500&h=500&fit=crop' },
    { id: 6, title: 'Modern Building', category: 'architecture', image: 'https://images.unsplash.com/photo-1486718448742-163732cd3d3d?w=500&h=500&fit=crop' },
    { id: 7, title: 'Forest Path', category: 'nature', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=500&fit=crop' },
    { id: 8, title: 'Code Screen', category: 'technology', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=500&fit=crop' },
    { id: 9, title: 'Classic Car', category: 'cars', image: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=500&h=500&fit=crop' },
    { id: 10, title: 'Nebula', category: 'space', image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=500&h=500&fit=crop' },
    { id: 11, title: 'Eagle Flight', category: 'animals', image: 'https://images.unsplash.com/photo-1540573133985-c22aded902d4?w=500&h=500&fit=crop' },
    { id: 12, title: 'Skyscraper', category: 'architecture', image: 'https://images.unsplash.com/photo-1479839672679-a464822900b8?w=500&h=500&fit=crop' },
    { id: 13, title: 'Ocean Waves', category: 'nature', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=500&fit=crop' },
    { id: 14, title: 'AI Robot', category: 'technology', image: 'https://images.unsplash.com/photo-1655720828018-edd5fa32a203?w=500&h=500&fit=crop' },
    { id: 15, title: 'Speed Demon', category: 'cars', image: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=500&h=500&fit=crop' },
];

// ========== State Management ========== 
let currentFilter = 'all';
let currentIndex = 0;
let filteredGallery = [...galleryData];
let favorites = new Set(JSON.parse(localStorage.getItem('favorites') || '[]'));
let isSlideshow = false;
let slideshowInterval;

// ========== DOM Elements ========== 
const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCategory = document.getElementById('lightboxCategory');
const closeLightbox = document.getElementById('closeLightbox');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const favBtn = document.getElementById('favBtn');
const downloadBtn = document.getElementById('downloadBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const slideshowBtn = document.getElementById('slideshowBtn');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const backToTop = document.getElementById('backToTop');
const shuffleBtn = document.getElementById('shuffleBtn');
const currentIndexSpan = document.getElementById('currentIndex');
const totalImagesSpan = document.getElementById('totalImages');

// ========== Initialize ========== 
function init() {
    renderGallery();
    setupEventListeners();
    updateTotalImages();
}

// ========== Render Gallery ========== 
function renderGallery() {
    galleryGrid.innerHTML = '';
    filteredGallery.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'gallery-card';
        card.innerHTML = `
            <img class="gallery-image" src="${item.image}" alt="${item.title}" loading="lazy">
            <div class="gallery-overlay">
                <div class="gallery-title">${item.title}</div>
                <div class="gallery-category">${item.category}</div>
                <div class="gallery-actions">
                    <button class="fav-btn ${favorites.has(item.id) ? 'liked' : ''}" data-id="${item.id}">♡</button>
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => openLightbox(index));
        card.querySelector('.fav-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavorite(item.id);
        });
        
        galleryGrid.appendChild(card);
    });
}

// ========== Lightbox Functions ========== 
function openLightbox(index) {
    currentIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightboxFunc() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    stopSlideshow();
}

function updateLightboxImage() {
    const item = filteredGallery[currentIndex];
    lightboxImage.src = item.image;
    lightboxTitle.textContent = item.title;
    lightboxCategory.textContent = `Category: ${item.category}`;
    currentIndexSpan.textContent = currentIndex + 1;
    updateFavBtnStyle();
}

function updateFavBtnStyle() {
    if (favorites.has(filteredGallery[currentIndex].id)) {
        favBtn.textContent = '♥ Favorited';
    } else {
        favBtn.textContent = '♡ Favorite';
    }
}

function navigateLightbox(direction) {
    currentIndex = (currentIndex + direction + filteredGallery.length) % filteredGallery.length;
    updateLightboxImage();
}

// ========== Favorite Functions ========== 
function toggleFavorite(id) {
    if (favorites.has(id)) {
        favorites.delete(id);
    } else {
        favorites.add(id);
    }
    localStorage.setItem('favorites', JSON.stringify([...favorites]));
    renderGallery();
    updateFavBtnStyle();
}

// ========== Filter Functions ========== 
function filterGallery(category) {
    currentFilter = category;
    filteredGallery = category === 'all' 
        ? [...galleryData]
        : galleryData.filter(item => item.category === category);
    renderGallery();
    updateTotalImages();
}

// ========== Search Function ========== 
function searchGallery(query) {
    const lowerQuery = query.toLowerCase();
    filteredGallery = galleryData.filter(item => 
        (currentFilter === 'all' || item.category === currentFilter) &&
        (item.title.toLowerCase().includes(lowerQuery) || 
         item.category.toLowerCase().includes(lowerQuery))
    );
    renderGallery();
    updateTotalImages();
}

// ========== Slideshow Functions ========== 
function startSlideshow() {
    isSlideshow = true;
    slideshowBtn.textContent = '⏸ Stop Slideshow';
    slideshowInterval = setInterval(() => {
        navigateLightbox(1);
    }, 3000);
}

function stopSlideshow() {
    isSlideshow = false;
    slideshowBtn.textContent = '▶ Slideshow';
    clearInterval(slideshowInterval);
}

// ========== Shuffle Function ========== 
function shuffleGallery() {
    for (let i = filteredGallery.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [filteredGallery[i], filteredGallery[j]] = [filteredGallery[j], filteredGallery[i]];
    }
    renderGallery();
}

// ========== Download Function ========== 
function downloadImage() {
    const item = filteredGallery[currentIndex];
    const link = document.createElement('a');
    link.href = item.image;
    link.download = `${item.title}.jpg`;
    link.click();
}

// ========== Fullscreen Function ========== 
function toggleFullscreen() {
    const elem = lightboxImage;
    if (elem.requestFullscreen) {
        elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
        elem.webkitRequestFullscreen();
    }
}

// ========== Utility Functions ========== 
function updateTotalImages() {
    totalImagesSpan.textContent = filteredGallery.length;
}

// ========== Event Listeners ========== 
function setupEventListeners() {
    // Lightbox controls
    closeLightbox.addEventListener('click', closeLightboxFunc);
    prevBtn.addEventListener('click', () => navigateLightbox(-1));
    nextBtn.addEventListener('click', () => navigateLightbox(1));
    favBtn.addEventListener('click', () => toggleFavorite(filteredGallery[currentIndex].id));
    downloadBtn.addEventListener('click', downloadImage);
    fullscreenBtn.addEventListener('click', toggleFullscreen);
    slideshowBtn.addEventListener('click', () => {
        isSlideshow ? stopSlideshow() : startSlideshow();
    });

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            filterGallery(e.target.dataset.filter);
            currentIndex = 0;
        });
    });

    // Search
    searchInput.addEventListener('input', (e) => {
        searchGallery(e.target.value);
        currentIndex = 0;
    });

    // Shuffle
    shuffleBtn.addEventListener('click', shuffleGallery);

    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
        if (e.key === 'Escape') closeLightboxFunc();
    });

    // Back to top
    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('show', window.scrollY > 300);
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Close lightbox on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightboxFunc();
    });

    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) navigateLightbox(1);
            else navigateLightbox(-1);
        }
    }

    // Prevent zoom on double tap
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (e) => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
}

// ========== Initialize on Load ========== 
document.addEventListener('DOMContentLoaded', init);
