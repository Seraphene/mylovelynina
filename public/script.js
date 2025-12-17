// Photo Storage Class for Firebase Realtime Database
class PhotoStorage {
    constructor() {
        this.database = window.firebaseDatabase;
    }
    
    async savePhoto(photoId, imageData, metadata = {}) {
        try {
            const photoData = {
                imageData: imageData,
                metadata: {
                    ...metadata,
                    timestamp: new Date().toISOString(),
                    size: imageData.length
                }
            };
            
            await this.database.ref(`scrapbook/photos/${photoId}`).set(photoData);
            console.log('Photo saved successfully:', photoId);
            return true;
        } catch (error) {
            console.error('Error saving photo:', error);
            return false;
        }
    }
    
    async loadPhoto(photoId) {
        try {
            const snapshot = await this.database.ref(`scrapbook/photos/${photoId}`).once('value');
            
            if (snapshot.exists()) {
                return snapshot.val();
            } else {
                console.log('Photo not found:', photoId);
                return null;
            }
        } catch (error) {
            console.error('Error loading photo:', error);
            return null;
        }
    }
    
    async loadAllPhotos() {
        try {
            const snapshot = await this.database.ref('scrapbook/photos').once('value');
            
            if (snapshot.exists()) {
                return snapshot.val();
            } else {
                return {};
            }
        } catch (error) {
            console.error('Error loading photos:', error);
            return {};
        }
    }
    
    generatePhotoId() {
        return 'photo_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
    
    compressImage(file, maxWidth = 800, quality = 0.8) {
        return new Promise((resolve) => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const img = new Image();
            
            img.onload = () => {
                // Calculate new dimensions
                let { width, height } = img;
                if (width > maxWidth) {
                    height = (height * maxWidth) / width;
                    width = maxWidth;
                }
                
                canvas.width = width;
                canvas.height = height;
                
                // Draw and compress
                ctx.drawImage(img, 0, 0, width, height);
                const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
                resolve(compressedDataUrl);
            };
            
            img.src = URL.createObjectURL(file);
        });
    }
}

// Virtual Scrapbook JavaScript
class VirtualScrapbook {
    constructor() {
        this.currentPage = 0;
        this.totalPages = 7;
        this.isScrapbookOpen = false;
        this.isMusicPlaying = false;
        this.music = null;
        this.photoStorage = new PhotoStorage();
        
        this.init();
    }
    
    init() {
        this.createPageIndicators();
        this.setupEventListeners();
        this.updateNavigation();
        this.initializeAnalytics();
    }
    
    initializeAnalytics() {
        // Track when the scrapbook is opened
        if (window.firebaseAnalytics) {
            console.log('Firebase Analytics initialized for the virtual scrapbook');
        }
    }
    
    createPageIndicators() {
        const indicatorsContainer = document.getElementById('pageIndicators');
        indicatorsContainer.innerHTML = '';
        
        for (let i = 0; i < this.totalPages; i++) {
            const indicator = document.createElement('div');
            indicator.className = 'page-indicator';
            if (i === 0) indicator.classList.add('active');
            indicator.addEventListener('click', () => this.goToPage(i));
            indicatorsContainer.appendChild(indicator);
        }
    }
    
    setupEventListeners() {
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!this.isScrapbookOpen) return;
            
            switch(e.key) {
                case 'ArrowLeft':
                    this.previousPage();
                    break;
                case 'ArrowRight':
                    this.nextPage();
                    break;
                case 'Escape':
                    this.closeScrapbook();
                    break;
            }
        });
        
        // Touch/swipe support
        let startX = 0;
        let startY = 0;
        
        document.addEventListener('touchstart', (e) => {
            if (!this.isScrapbookOpen) return;
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        });
        
        document.addEventListener('touchend', (e) => {
            if (!this.isScrapbookOpen) return;
            
            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            const diffX = startX - endX;
            const diffY = startY - endY;
            
            // Only trigger if horizontal swipe is more significant than vertical
            if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    this.nextPage();
                } else {
                    this.previousPage();
                }
            }
        });
    }
    
    openScrapbook() {
        const cover = document.getElementById('cover');
        const scrapbook = document.getElementById('scrapbook');
        const navigation = document.getElementById('navigation');
        
        cover.classList.remove('active');
        cover.style.transform = 'rotateY(-90deg)';
        
        setTimeout(() => {
            cover.style.display = 'none';
            scrapbook.classList.add('active');
            navigation.style.display = 'flex';
            this.isScrapbookOpen = true;
            this.showPage(0);
            
            // Track scrapbook opening in analytics
            if (window.firebaseAnalytics) {
                // You can add custom analytics events here
                console.log('Scrapbook opened - tracking analytics event');
            }
        }, 400);
        
        // Add entrance animation
        setTimeout(() => {
            document.querySelectorAll('.scrapbook-page').forEach((page, index) => {
                if (index === 0) {
                    page.classList.add('fade-in');
                }
            });
        }, 500);
    }
    
    closeScrapbook() {
        const cover = document.getElementById('cover');
        const scrapbook = document.getElementById('scrapbook');
        const navigation = document.getElementById('navigation');
        
        scrapbook.classList.remove('active');
        navigation.style.display = 'none';
        
        setTimeout(() => {
            scrapbook.style.display = 'none';
            cover.style.display = 'flex';
            cover.classList.add('active');
            this.isScrapbookOpen = false;
            this.currentPage = 0;
            this.updateNavigation();
            
            // Reset cover page transform
            cover.style.transform = 'rotateY(0deg)';
        }, 400);
    }
    
    showPage(pageIndex) {
        // Hide all pages
        document.querySelectorAll('.scrapbook-page').forEach(page => {
            page.classList.remove('active', 'prev');
        });
        
        // Show current page
        const currentPageElement = document.getElementById(`page${pageIndex + 1}`);
        if (currentPageElement) {
            currentPageElement.classList.add('active');
            
            // Add animation based on direction
            if (pageIndex > this.currentPage) {
                currentPageElement.classList.add('slide-in-right');
            } else if (pageIndex < this.currentPage) {
                currentPageElement.classList.add('slide-in-left');
            }
        }
        
        this.currentPage = pageIndex;
        this.updateNavigation();
        this.updatePageIndicators();
        
        // Track page views in analytics
        if (window.firebaseAnalytics) {
            console.log(`Viewing page ${pageIndex + 1} - tracking analytics event`);
        }
    }
    
    nextPage() {
        if (this.currentPage < this.totalPages - 1) {
            this.showPage(this.currentPage + 1);
        }
    }
    
    previousPage() {
        if (this.currentPage > 0) {
            this.showPage(this.currentPage - 1);
        }
    }
    
    goToPage(pageIndex) {
        if (pageIndex >= 0 && pageIndex < this.totalPages) {
            this.showPage(pageIndex);
        }
    }
    
    updateNavigation() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        prevBtn.disabled = this.currentPage === 0;
        nextBtn.disabled = this.currentPage === this.totalPages - 1;
    }
    
    updatePageIndicators() {
        document.querySelectorAll('.page-indicator').forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentPage);
        });
    }
    
    toggleMusic() {
        const musicToggle = document.querySelector('.music-toggle i');
        
        if (this.isMusicPlaying) {
            this.stopMusic();
            musicToggle.className = 'fas fa-music';
        } else {
            this.playMusic();
            musicToggle.className = 'fas fa-pause';
        }
    }
    
    playMusic() {
        // You can add your own music file here
        // For now, we'll just simulate music playing
        this.isMusicPlaying = true;
        
        // Add visual feedback
        document.querySelector('.music-player').style.background = 'rgba(214, 51, 132, 0.9)';
        document.querySelector('.music-player').style.color = 'white';
        
        // You can uncomment and add your music file:
        // this.music = new Audio('path/to/your/music.mp3');
        // this.music.loop = true;
        // this.music.play().catch(e => console.log('Music autoplay prevented:', e));
    }
    
    stopMusic() {
        this.isMusicPlaying = false;
        
        // Remove visual feedback
        document.querySelector('.music-player').style.background = 'rgba(255,255,255,0.9)';
        document.querySelector('.music-player').style.color = 'inherit';
        
        if (this.music) {
            this.music.pause();
            this.music.currentTime = 0;
        }
    }
}

// Global functions for HTML onclick events
let scrapbook;

function openScrapbook() {
    scrapbook.openScrapbook();
}

function nextPage() {
    scrapbook.nextPage();
}

function previousPage() {
    scrapbook.previousPage();
}

function toggleMusic() {
    scrapbook.toggleMusic();
}

function goBackToCover() {
    scrapbook.closeScrapbook();
}

// Initialize the scrapbook when the page loads
document.addEventListener('DOMContentLoaded', () => {
    scrapbook = new VirtualScrapbook();
    
    // Add some interactive features
    addInteractiveFeatures();
    
    // Track page load in analytics
    if (window.firebaseAnalytics) {
        console.log('Virtual Scrapbook loaded - tracking analytics event');
    }
});

function addInteractiveFeatures() {
    // Add click effects to photo placeholders
    document.querySelectorAll('.photo-placeholder').forEach((placeholder, index) => {
        placeholder.addEventListener('click', async function() {
            // Create a file input for photo upload
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.style.display = 'none';
            
            input.addEventListener('change', async function(e) {
                const file = e.target.files[0];
                if (file) {
                    // Show loading state
                    placeholder.innerHTML = '<i class="fas fa-spinner fa-spin"></i><p>Uploading...</p>';
                    
                    try {
                        // Compress the image
                        const compressedImage = await scrapbook.photoStorage.compressImage(file);
                        
                        // Generate unique photo ID
                        const photoId = scrapbook.photoStorage.generatePhotoId();
                        
                        // Save to Firebase
                        const success = await scrapbook.photoStorage.savePhoto(photoId, compressedImage, {
                            originalName: file.name,
                            placeholderIndex: index,
                            page: getCurrentPageFromPlaceholder(placeholder)
                        });
                        
                        if (success) {
                            // Display the image
                            placeholder.innerHTML = `<img src="${compressedImage}" alt="Uploaded photo" style="width: 100%; height: 100%; object-fit: cover; border-radius: inherit;">`;
                            
                            // Store photo ID for future reference
                            placeholder.setAttribute('data-photo-id', photoId);
                            
                            // Show success message
                            showNotification('Photo uploaded successfully!', 'success');
                        } else {
                            throw new Error('Failed to save photo');
                        }
                    } catch (error) {
                        console.error('Error uploading photo:', error);
                        placeholder.innerHTML = '<i class="fas fa-exclamation-triangle"></i><p>Upload failed. Click to try again.</p>';
                        showNotification('Failed to upload photo. Please try again.', 'error');
                    }
                }
            });
            
            document.body.appendChild(input);
            input.click();
            document.body.removeChild(input);
        });
    });
    
    // Load existing photos on page load
    loadExistingPhotos();
    
    // Add hover effects to memory boxes
    document.querySelectorAll('.memory-box, .moment-card, .letter, .message-card').forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });
    
    // Add typing animation to story text
    const storyTexts = document.querySelectorAll('.story-text');
    storyTexts.forEach(text => {
        const originalText = text.textContent;
        text.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                text.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 30);
            }
        };
        
        // Start typing animation when page becomes visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    typeWriter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(text);
    });
}

function getCurrentPageFromPlaceholder(placeholder) {
    const page = placeholder.closest('.scrapbook-page');
    if (page) {
        return page.id;
    }
    return 'unknown';
}

async function loadExistingPhotos() {
    try {
        const photos = await scrapbook.photoStorage.loadAllPhotos();
        
        Object.entries(photos).forEach(([photoId, photoData]) => {
            const placeholders = document.querySelectorAll('.photo-placeholder');
            const metadata = photoData.metadata;
            
            if (metadata.placeholderIndex !== undefined && placeholders[metadata.placeholderIndex]) {
                const placeholder = placeholders[metadata.placeholderIndex];
                placeholder.innerHTML = `<img src="${photoData.imageData}" alt="Uploaded photo" style="width: 100%; height: 100%; object-fit: cover; border-radius: inherit;">`;
                placeholder.setAttribute('data-photo-id', photoId);
            }
        });
    } catch (error) {
        console.error('Error loading existing photos:', error);
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 10000;
        font-weight: 500;
        max-width: 300px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add some confetti effect for birthday page
function createConfetti() {
    const confettiCount = 50;
    const colors = ['#ff6b9d', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        
        document.body.appendChild(confetti);
        
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(100vh) rotate(360deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        animation.addEventListener('finish', () => {
            confetti.remove();
        });
    }
}

// Add confetti when reaching the birthday page
document.addEventListener('DOMContentLoaded', () => {
    const birthdayPage = document.getElementById('page7');
    if (birthdayPage) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(createConfetti, 1000);
                    observer.unobserve(entry.target);
                    
                    // Track birthday page view in analytics
                    if (window.firebaseAnalytics) {
                        console.log('Birthday page reached - tracking analytics event');
                    }
                }
            });
        });
        
        observer.observe(birthdayPage);
    }
});