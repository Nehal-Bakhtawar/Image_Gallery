const imagesData = [
    { id: 1, title: 'Misty Mountains', category: 'nature', src: 'https://picsum.photos/id/1015/800/600' },
    { id: 2, title: 'Urban Skyline', category: 'architecture', src: 'https://picsum.photos/id/1011/800/600' },
    { id: 3, title: 'Forest River', category: 'nature', src: 'https://picsum.photos/id/1018/800/600' },
    { id: 4, title: 'Wild Deer', category: 'animals', src: 'https://picsum.photos/id/1003/800/600' },
    { id: 5, title: 'Modern Bridge', category: 'architecture', src: 'https://picsum.photos/id/1043/800/600' },
    { id: 6, title: 'Ocean Waves', category: 'nature', src: 'https://picsum.photos/id/1041/800/600' },
    { id: 7, title: 'Sleepy Cat', category: 'animals', src: 'https://picsum.photos/id/1074/800/600' },
    { id: 8, title: 'Old Church', category: 'architecture', src: 'https://picsum.photos/id/1047/800/600' },
    { id: 9, title: 'Majestic Tiger', category: 'animals', src: 'https://picsum.photos/id/1084/800/600' },
    { id: 10, title: 'Mountain Lake', category: 'nature', src: 'https://picsum.photos/id/1036/800/600' },
    { id: 11, title: 'Skyscraper', category: 'architecture', src: 'https://picsum.photos/id/1069/800/600' },
    { id: 12, title: 'Dog', category: 'animals', src: 'https://picsum.photos/id/237/800/600' },
    { id: 13, title: 'Modern House', category: 'houses', src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80' },
    { id: 14, title: 'Suburban Home', category: 'houses', src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80' },
    { id: 15, title: 'Cozy Cabin', category: 'houses', src: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80' },
    { id: 16, title: 'Tom and Jerry', category: 'cartoons', src: 'tom-and-jerry.jpeg' },
    { id: 17, title: 'Dora', category: 'cartoons', src: 'dora-the-explorer--dora-vector.jpg' },
    { id: 18, title: 'Fairy', category: 'cartoons', src: 'fairy.avif' }
];

const galleryGrid = document.getElementById('gallery-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
const lightboxOverlay = document.getElementById('lightbox-overlay');

let currentFilteredImages = [];
let currentIndex = 0;

// Initialize Gallery
function renderGallery(filter = 'all') {
    galleryGrid.innerHTML = '';
    
    currentFilteredImages = imagesData.filter(img => filter === 'all' || img.category === filter);
    
    currentFilteredImages.forEach((img, index) => {
        const item = document.createElement('div');
        item.classList.add('gallery-item', 'show');
        // Add a slight delay to animation for cascading effect
        item.style.animationDelay = `${index * 0.05}s`;
        item.dataset.index = index;
        
        item.innerHTML = `
            <img src="${img.src}" alt="${img.title}" loading="lazy">
            <div class="item-overlay">
                <div class="item-info">
                    <h3>${img.title}</h3>
                    <p>${img.category}</p>
                </div>
            </div>
        `;
        
        item.addEventListener('click', () => openLightbox(index));
        galleryGrid.appendChild(item);
    });
}

// Filter Logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Filter gallery
        const filter = btn.dataset.filter;
        renderGallery(filter);
    });
});

// Lightbox Logic
function openLightbox(index) {
    currentIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

function updateLightboxImage() {
    const imgData = currentFilteredImages[currentIndex];
    // Add a quick fade effect
    lightboxImg.style.opacity = '0';
    setTimeout(() => {
        lightboxImg.src = imgData.src;
        lightboxImg.alt = imgData.title;
        lightboxCaption.textContent = imgData.title;
        lightboxImg.style.opacity = '1';
    }, 200);
}

// Ensure smooth opacity transition for image changes
lightboxImg.style.transition = 'opacity 0.2s ease, transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

function prevImage() {
    currentIndex = (currentIndex === 0) ? currentFilteredImages.length - 1 : currentIndex - 1;
    updateLightboxImage();
}

function nextImage() {
    currentIndex = (currentIndex === currentFilteredImages.length - 1) ? 0 : currentIndex + 1;
    updateLightboxImage();
}

// Event Listeners for Lightbox
lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', prevImage);
lightboxNext.addEventListener('click', nextImage);
lightboxOverlay.addEventListener('click', closeLightbox);

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
});

// Initial Render
renderGallery();
