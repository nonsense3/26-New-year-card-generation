// Theme Management
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
const html = document.documentElement;

// Load saved theme or default to light
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// Card Data - Multiple Genres with Styles
const cardTemplates = {
    anime: [
        { message: "May your new year be as epic as a shonen protagonist's journey! Believe in yourself and achieve your dreams! 🎌", icon: "⚔️", title: "Anime New Year!", style: "anime", layout: "center", bgPattern: "stars", iconSize: "large", titleStyle: "cute" },
        { message: "Like Naruto's determination, may you never give up on your goals! Happy New Year! 🍜", icon: "🔥", title: "Believe It!", style: "anime", layout: "spread", bgPattern: "confetti", iconSize: "normal", titleStyle: "normal" },
        { message: "May your year be filled with adventures like in One Piece! Set sail for greatness! 🏴‍☠️", icon: "⚓", title: "Adventure Awaits!", style: "vibrant", layout: "top", bgPattern: "waves", iconSize: "large", titleStyle: "normal" },
        { message: "Channel your inner strength like Goku! This year, reach new power levels! 💪", icon: "🌟", title: "Power Up!", style: "bold", layout: "center", bgPattern: "stars", iconSize: "large", titleStyle: "cute" },
        { message: "May your dreams come true like in Studio Ghibli films! A magical year ahead! ✨", icon: "🎬", title: "Magical Year!", style: "soft", layout: "spread", bgPattern: "hearts", iconSize: "normal", titleStyle: "elegant" },
        { message: "Like Sailor Moon, may you shine bright and spread positivity everywhere! 🌙", icon: "🌙", title: "Shine Bright!", style: "cute", layout: "center", bgPattern: "stars", iconSize: "large", titleStyle: "cute" },
        { message: "May your year be filled with epic battles and victories like in Attack on Titan! ⚔️", icon: "⚔️", title: "Victory Awaits!", style: "gaming", layout: "top", bgPattern: "dots", iconSize: "normal", titleStyle: "normal" },
    ],
    games: [
        { message: "Level up your life this year! May every challenge make you stronger! 🎮", icon: "🎯", title: "Level Up 2026!", style: "gaming", layout: "center", bgPattern: "dots", iconSize: "large", titleStyle: "cute" },
        { message: "Like a true gamer, may you achieve all your quests and unlock new achievements! 🏆", icon: "🎖️", title: "Achievement Unlocked!", style: "golden", layout: "spread", bgPattern: "confetti", iconSize: "normal", titleStyle: "normal" },
        { message: "May your year be legendary like The Witcher's adventures! Epic moments await! ⚔️", icon: "🗡️", title: "Legendary Year!", style: "bold", layout: "top", bgPattern: "stars", iconSize: "large", titleStyle: "normal" },
        { message: "Like in Assassin's Creed, may you explore new horizons and discover greatness! 🏔️", icon: "🗺️", title: "Explore & Conquer!", style: "gaming", layout: "center", bgPattern: "waves", iconSize: "normal", titleStyle: "cute" },
        { message: "May your year be as epic as a Final Fantasy journey! New adventures begin! 🌟", icon: "💎", title: "Epic Adventure!", style: "vibrant", layout: "spread", bgPattern: "stars", iconSize: "large", titleStyle: "elegant" },
        { message: "Like in Cyberpunk 2077, may you build your future and reach for the stars! 🚀", icon: "🤖", title: "Future Ready!", style: "gaming", layout: "center", bgPattern: "dots", iconSize: "normal", titleStyle: "normal" },
        { message: "May your year be filled with victories like in Call of Duty! Stay strong! 💪", icon: "🎖️", title: "Victory Awaits!", style: "bold", layout: "top", bgPattern: "confetti", iconSize: "large", titleStyle: "cute" },
        { message: "Like in Minecraft, may you build amazing things and create your own world! 🎮", icon: "🧱", title: "Build Dreams!", style: "cute", layout: "center", bgPattern: "dots", iconSize: "normal", titleStyle: "cute" },
    ],
    hollywood: [
        { message: "May your year be as amazing as a Marvel movie! Superhero moments await! 🦸", icon: "💥", title: "Superhero Year!", style: "vibrant", layout: "center", bgPattern: "stars", iconSize: "large", titleStyle: "cute" },
        { message: "Like in Star Wars, may the force be with you throughout this amazing year! ⭐", icon: "🌌", title: "May the Force...", style: "bold", layout: "spread", bgPattern: "stars", iconSize: "normal", titleStyle: "elegant" },
        { message: "May your dreams come true like in The Matrix! Choose your own adventure! 🔴", icon: "💊", title: "Choose Wisely!", style: "gaming", layout: "top", bgPattern: "dots", iconSize: "large", titleStyle: "normal" },
        { message: "Like in Inception, may you achieve your deepest goals and make them reality! 🌀", icon: "🎯", title: "Dream Big!", style: "elegant", layout: "center", bgPattern: "waves", iconSize: "normal", titleStyle: "cute" },
        { message: "May your year be as thrilling as a James Bond mission! Adventure calls! 🎬", icon: "🎭", title: "Mission 2026!", style: "golden", layout: "spread", bgPattern: "confetti", iconSize: "large", titleStyle: "normal" },
        { message: "Like in Harry Potter, may magic fill your year with wonder and joy! ✨", icon: "🪄", title: "Magical Year!", style: "cute", layout: "center", bgPattern: "stars", iconSize: "normal", titleStyle: "cute" },
    ],
    bollywood: [
        { message: "May your year be filled with joy, dance, and celebration like a Bollywood blockbuster! 🎬", icon: "💃", title: "Bollywood Style!", style: "vibrant", layout: "center", bgPattern: "confetti", iconSize: "large", titleStyle: "cute" },
        { message: "Like in 3 Idiots, may you follow your passion and find true happiness! ❤️", icon: "🎓", title: "Follow Your Heart!", style: "soft", layout: "spread", bgPattern: "hearts", iconSize: "normal", titleStyle: "normal" },
        { message: "May your year be as colorful and vibrant as a Holi celebration! 🎨", icon: "🌈", title: "Colorful Year!", style: "cute", layout: "top", bgPattern: "dots", iconSize: "large", titleStyle: "cute" },
        { message: "Like in Dangal, may you overcome all challenges and achieve greatness! 💪", icon: "🏆", title: "Champion Year!", style: "golden", layout: "center", bgPattern: "stars", iconSize: "normal", titleStyle: "normal" },
        { message: "May your year be filled with love, laughter, and Bollywood magic! ✨", icon: "🎭", title: "Magical Moments!", style: "romantic", layout: "spread", bgPattern: "hearts", iconSize: "large", titleStyle: "elegant" },
        { message: "Like in Zindagi Na Milegi Dobara, may you live life to the fullest! 🌊", icon: "🌊", title: "Live Fully!", style: "elegant", layout: "center", bgPattern: "waves", iconSize: "normal", titleStyle: "cute" },
    ],
    kdrama: [
        { message: "May your year be as romantic and heartwarming as a K-drama! Love and joy await! 💕", icon: "🌸", title: "K-Drama Year!", style: "romantic", layout: "center", bgPattern: "hearts", iconSize: "large", titleStyle: "cute" },
        { message: "Like in Crash Landing on You, may unexpected blessings come your way! 🍀", icon: "🎁", title: "Unexpected Joy!", style: "soft", layout: "spread", bgPattern: "stars", iconSize: "normal", titleStyle: "normal" },
        { message: "May your year be filled with beautiful moments like cherry blossoms in spring! 🌸", icon: "🌺", title: "Beautiful Year!", style: "pastel", layout: "top", bgPattern: "hearts", iconSize: "large", titleStyle: "elegant" },
        { message: "Like in Itaewon Class, may you build your dreams and achieve success! 🏢", icon: "💼", title: "Build Your Dreams!", style: "elegant", layout: "center", bgPattern: "dots", iconSize: "normal", titleStyle: "cute" },
        { message: "May your year be as sweet and memorable as a K-drama romance! 💖", icon: "🍬", title: "Sweet Memories!", style: "cute", layout: "spread", bgPattern: "confetti", iconSize: "large", titleStyle: "cute" },
        { message: "Like in Goblin, may you find your destiny and true happiness! ⭐", icon: "⭐", title: "Find Destiny!", style: "romantic", layout: "center", bgPattern: "stars", iconSize: "normal", titleStyle: "elegant" },
    ],
    general: [
        { message: "May this new year bring you endless joy, success, and unforgettable moments! 🎉", icon: "🌟", title: "Happy New Year!", style: "cute", layout: "center", bgPattern: "confetti", iconSize: "large", titleStyle: "cute" },
        { message: "Wishing you a year filled with love, laughter, and all your heart's desires! ❤️", icon: "💝", title: "Year of Love!", style: "romantic", layout: "spread", bgPattern: "hearts", iconSize: "normal", titleStyle: "elegant" },
        { message: "May every day of this year be a new beginning filled with hope and happiness! 🌅", icon: "☀️", title: "New Beginnings!", style: "soft", layout: "top", bgPattern: "stars", iconSize: "large", titleStyle: "cute" },
        { message: "Here's to a year of growth, adventure, and making your dreams come true! 🚀", icon: "🎯", title: "Dream Big!", style: "vibrant", layout: "center", bgPattern: "waves", iconSize: "normal", titleStyle: "normal" },
        { message: "May your year shine bright with success, health, and prosperity! ✨", icon: "💎", title: "Shine Bright!", style: "golden", layout: "spread", bgPattern: "stars", iconSize: "large", titleStyle: "elegant" },
        { message: "Wishing you a year filled with cute moments, happy memories, and endless smiles! 😊", icon: "🎈", title: "Cute Year!", style: "cute", layout: "center", bgPattern: "confetti", iconSize: "normal", titleStyle: "cute" },
        { message: "May your year be as beautiful as a sunset and as bright as the stars! 🌅", icon: "⭐", title: "Beautiful Year!", style: "pastel", layout: "spread", bgPattern: "hearts", iconSize: "large", titleStyle: "cute" },
    ]
};

// DOM Elements
const nameSection = document.getElementById('nameSection');
const cardSection = document.getElementById('cardSection');
const userNameInput = document.getElementById('userName');
const generateBtn = document.getElementById('generateBtn');
const regenerateBtn = document.getElementById('regenerateBtn');
const shareBtn = document.getElementById('shareBtn');
const shareModal = document.getElementById('shareModal');
const closeModal = document.getElementById('closeModal');
const wishCard = document.getElementById('wishCard');
const cardTitle = document.getElementById('cardTitle');
const cardIcon = document.getElementById('cardIcon');
const cardMessage = document.getElementById('cardMessage');
const cardName = document.getElementById('cardName');
const cardFront = document.getElementById('cardFront');
const cardContent = document.getElementById('cardContent');
const cardBgImage = document.getElementById('cardBgImage');

let currentUserName = '';

// Generate Random Card
function generateCard() {
    const name = userNameInput.value.trim();
    
    if (!name) {
        alert('Please enter your name first!');
        userNameInput.focus();
        return;
    }
    
    currentUserName = name;
    
    // Get all categories
    const allCategories = Object.keys(cardTemplates);
    const randomCategory = allCategories[Math.floor(Math.random() * allCategories.length)];
    const categoryCards = cardTemplates[randomCategory];
    const randomCard = categoryCards[Math.floor(Math.random() * categoryCards.length)];
    
    // Update card content
    cardTitle.textContent = randomCard.title;
    cardIcon.textContent = randomCard.icon;
    cardMessage.textContent = randomCard.message;
    cardName.textContent = `- ${name}`;
    
    // Apply card styling
    applyCardStyle(randomCard);
    
    // Show card section, hide name section
    nameSection.classList.add('hidden');
    cardSection.classList.remove('hidden');
    
    // Add animation
    wishCard.style.animation = 'none';
    setTimeout(() => {
        wishCard.style.animation = 'fadeIn 0.5s ease';
    }, 10);
}

// Apply card styling with all variations
function applyCardStyle(card) {
    // Remove all style classes
    cardFront.classList.remove('card-style-cute', 'card-style-anime', 'card-style-gaming', 
                                'card-style-romantic', 'card-style-elegant', 'card-style-bold', 
                                'card-style-soft', 'card-style-vibrant', 'card-style-pastel', 'card-style-golden');
    
    cardContent.classList.remove('card-layout-center', 'card-layout-top', 
                                 'card-layout-bottom', 'card-layout-spread');
    
    cardTitle.classList.remove('card-title-cute', 'card-title-elegant');
    cardMessage.classList.remove('card-message-cute');
    cardName.classList.remove('card-name-cute');
    cardIcon.classList.remove('card-icon-large', 'card-icon-small');
    
    cardBgImage.classList.remove('bg-pattern-stars', 'bg-pattern-hearts', 
                                'bg-pattern-confetti', 'bg-pattern-dots', 'bg-pattern-waves');
    
    // Apply style
    if (card.style) {
        cardFront.classList.add(`card-style-${card.style}`);
    }
    
    // Apply layout
    if (card.layout) {
        cardContent.classList.add(`card-layout-${card.layout}`);
    }
    
    // Apply background pattern
    if (card.bgPattern) {
        cardBgImage.classList.add(`bg-pattern-${card.bgPattern}`);
    }
    
    // Apply icon size
    if (card.iconSize) {
        if (card.iconSize === 'large') {
            cardIcon.classList.add('card-icon-large');
        } else if (card.iconSize === 'small') {
            cardIcon.classList.add('card-icon-small');
        }
    }
    
    // Apply title style
    if (card.titleStyle) {
        if (card.titleStyle === 'cute') {
            cardTitle.classList.add('card-title-cute');
        } else if (card.titleStyle === 'elegant') {
            cardTitle.classList.add('card-title-elegant');
        }
    }
    
    // Apply message style (cute style)
    if (card.messageStyle === 'cute') {
        cardMessage.classList.add('card-message-cute');
    }
    
    // Apply name style (cute style)
    if (card.nameStyle === 'cute' || card.style === 'cute') {
        cardName.classList.add('card-name-cute');
    }
    
    // Apply year style (cute style for cute cards)
    const yearElement = document.querySelector('.card-year');
    if (yearElement) {
        yearElement.classList.remove('card-year-cute');
        if (card.style === 'cute') {
            yearElement.classList.add('card-year-cute');
        }
    }
}

// Event Listeners
generateBtn.addEventListener('click', generateCard);
regenerateBtn.addEventListener('click', generateCard);

userNameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        generateCard();
    }
});

// Share Functionality
shareBtn.addEventListener('click', () => {
    shareModal.classList.remove('hidden');
});

closeModal.addEventListener('click', () => {
    shareModal.classList.add('hidden');
});

shareModal.addEventListener('click', (e) => {
    if (e.target === shareModal) {
        shareModal.classList.add('hidden');
    }
});

// Convert card to image
async function cardToImage() {
    try {
        const canvas = await html2canvas(wishCard, {
            backgroundColor: null,
            scale: 2,
            logging: false,
            useCORS: true
        });
        return canvas.toDataURL('image/jpeg', 0.95);
    } catch (error) {
        console.error('Error converting card to image:', error);
        alert('Error generating image. Please try again.');
        return null;
    }
}

// Share Options
document.querySelectorAll('.share-option').forEach(option => {
    option.addEventListener('click', async () => {
        const platform = option.dataset.platform;
        const imageDataUrl = await cardToImage();
        
        if (!imageDataUrl) return;
        
        switch(platform) {
            case 'whatsapp':
                shareToWhatsApp(imageDataUrl);
                break;
            case 'whatsapp-status':
                shareToWhatsAppStatus(imageDataUrl);
                break;
            case 'facebook':
                shareToFacebook(imageDataUrl);
                break;
            case 'facebook-story':
                shareToFacebookStory(imageDataUrl);
                break;
            case 'instagram':
                shareToInstagram(imageDataUrl);
                break;
            case 'instagram-story':
                shareToInstagramStory(imageDataUrl);
                break;
            case 'pinterest':
                shareToPinterest(imageDataUrl);
                break;
            case 'email':
                shareViaEmail(imageDataUrl);
                break;
            case 'download':
                downloadImage(imageDataUrl);
                break;
        }
        
        shareModal.classList.add('hidden');
    });
});

// Share Functions
function shareToWhatsApp(imageDataUrl) {
    const text = `Check out my New Year wish card! 🎉`;
    const blob = dataURLtoBlob(imageDataUrl);
    const file = new File([blob], 'new-year-card.jpg', { type: 'image/jpeg' });
    
    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({
            files: [file],
            title: 'New Year Wish Card',
            text: text
        });
    } else {
        // Fallback: Convert to blob URL and share
        const url = URL.createObjectURL(blob);
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
        setTimeout(() => URL.revokeObjectURL(url), 100);
    }
}

function shareToWhatsAppStatus(imageDataUrl) {
    // WhatsApp Status sharing (mobile only)
    const blob = dataURLtoBlob(imageDataUrl);
    const file = new File([blob], 'new-year-card.jpg', { type: 'image/jpeg' });
    
    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({
            files: [file],
            title: 'New Year Wish Card'
        });
    } else {
        alert('WhatsApp Status sharing is available on mobile devices. Please download the image and share it manually.');
        downloadImage(imageDataUrl);
    }
}

function shareToFacebook(imageDataUrl) {
    // Facebook sharing
    const blob = dataURLtoBlob(imageDataUrl);
    const formData = new FormData();
    formData.append('image', blob, 'new-year-card.jpg');
    
    // For Facebook, we'll use a workaround with a data URL
    const text = encodeURIComponent(`Check out my New Year wish card! 🎉`);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${text}`, '_blank');
    
    // Also download so user can upload manually
    setTimeout(() => {
        downloadImage(imageDataUrl);
    }, 500);
}

function shareToFacebookStory(imageDataUrl) {
    // Facebook Story (mobile app only)
    if (navigator.share) {
        const blob = dataURLtoBlob(imageDataUrl);
        const file = new File([blob], 'new-year-card.jpg', { type: 'image/jpeg' });
        
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
            navigator.share({
                files: [file],
                title: 'New Year Wish Card'
            });
        } else {
            alert('Facebook Story sharing is available on mobile devices. Please download the image and share it manually.');
            downloadImage(imageDataUrl);
        }
    } else {
        alert('Facebook Story sharing is available on mobile devices. Please download the image and share it manually.');
        downloadImage(imageDataUrl);
    }
}

function shareToInstagram(imageDataUrl) {
    // Instagram sharing (requires app on mobile)
    if (navigator.share) {
        const blob = dataURLtoBlob(imageDataUrl);
        const file = new File([blob], 'new-year-card.jpg', { type: 'image/jpeg' });
        
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
            navigator.share({
                files: [file],
                title: 'New Year Wish Card'
            });
        } else {
            alert('Instagram sharing is available on mobile devices. Please download the image and share it manually.');
            downloadImage(imageDataUrl);
        }
    } else {
        alert('Instagram sharing is available on mobile devices. Please download the image and share it manually.');
        downloadImage(imageDataUrl);
    }
}

function shareToInstagramStory(imageDataUrl) {
    // Instagram Story (mobile app only)
    if (navigator.share) {
        const blob = dataURLtoBlob(imageDataUrl);
        const file = new File([blob], 'new-year-card.jpg', { type: 'image/jpeg' });
        
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
            navigator.share({
                files: [file],
                title: 'New Year Wish Card'
            });
        } else {
            alert('Instagram Story sharing is available on mobile devices. Please download the image and share it manually.');
            downloadImage(imageDataUrl);
        }
    } else {
        alert('Instagram Story sharing is available on mobile devices. Please download the image and share it manually.');
        downloadImage(imageDataUrl);
    }
}

function shareToPinterest(imageDataUrl) {
    // Pinterest sharing
    const url = encodeURIComponent(window.location.href);
    const description = encodeURIComponent(`New Year Wish Card by ${currentUserName}`);
    const media = encodeURIComponent(imageDataUrl);
    
    window.open(`https://pinterest.com/pin/create/button/?url=${url}&media=${media}&description=${description}`, '_blank');
}

function shareViaEmail(imageDataUrl) {
    // Email sharing
    const subject = encodeURIComponent('My New Year Wish Card 🎉');
    const body = encodeURIComponent(`Check out my personalized New Year wish card!\n\nCreated by: ${currentUserName}\n\nWishing you a wonderful year ahead!`);
    
    // Convert image to base64 and attach
    const mailtoLink = `mailto:?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;
    
    // Also download so user can attach manually if needed
    setTimeout(() => {
        downloadImage(imageDataUrl);
    }, 500);
}

function downloadImage(imageDataUrl) {
    const link = document.createElement('a');
    link.download = `new-year-wish-card-${currentUserName}-${Date.now()}.jpg`;
    link.href = imageDataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Helper function to convert data URL to blob
function dataURLtoBlob(dataURL) {
    const arr = dataURL.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
}

// 3D Card Interaction
let isMouseDown = false;
let mouseX = 0;
let mouseY = 0;

wishCard.addEventListener('mousedown', (e) => {
    isMouseDown = true;
    mouseX = e.clientX;
    mouseY = e.clientY;
});

document.addEventListener('mousemove', (e) => {
    if (!isMouseDown) return;
    
    const deltaX = e.clientX - mouseX;
    const deltaY = e.clientY - mouseY;
    
    const rotateY = deltaX * 0.1;
    const rotateX = -deltaY * 0.1;
    
    wishCard.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
});

document.addEventListener('mouseup', () => {
    isMouseDown = false;
    wishCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
    wishCard.style.transition = 'transform 0.5s ease';
    setTimeout(() => {
        wishCard.style.transition = '';
    }, 500);
});

// Touch support for mobile
let touchStartX = 0;
let touchStartY = 0;

wishCard.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});

wishCard.addEventListener('touchmove', (e) => {
    const deltaX = e.touches[0].clientX - touchStartX;
    const deltaY = e.touches[0].clientY - touchStartY;
    
    const rotateY = deltaX * 0.1;
    const rotateX = -deltaY * 0.1;
    
    wishCard.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
});

wishCard.addEventListener('touchend', () => {
    wishCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
    wishCard.style.transition = 'transform 0.5s ease';
    setTimeout(() => {
        wishCard.style.transition = '';
    }, 500);
});

