// ============================================
// GOVERNMENT SCHEMES AWARENESS SYSTEM
// Main Application Script
// ============================================

// DOM Elements
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const closeModal = document.getElementById('closeModal');
const loginForm = document.getElementById('loginForm');
const schemeModal = document.getElementById('schemeModal');
const closeSchemeModal = document.getElementById('closeSchemeModal');
const schemeSearch = document.getElementById('schemeSearch');
const stateFilter = document.getElementById('stateFilter');
const categoryFilter = document.getElementById('categoryFilter');
const clearFiltersBtn = document.getElementById('clearFilters');
const schemesGrid = document.getElementById('schemesGrid');
const resultsCount = document.getElementById('resultsCount');
const heroSearch = document.getElementById('heroSearch');
const categoryCards = document.querySelectorAll('.category-card');
const hamburger = document.getElementById('hamburger');
const navbarMenu = document.querySelector('.navbar-menu');
const navLinks = document.querySelectorAll('.nav-link');
const featuredCarousel = document.getElementById('featuredCarousel');

// State management
let currentUser = null;
let currentFilters = {
    search: '',
    category: '',
    state: ''
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    loadInitialSchemes();
    setupEventListeners();
    loadFeaturedSchemes();
});

function initializeApp() {
    // Check if user is logged in
    const savedUser = localStorage.getItem('gsas_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }
}

// ============================================
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
    // Login modal
    loginBtn.addEventListener('click', openLoginModal);
    closeModal.addEventListener('click', closeLoginModal);
    loginForm.addEventListener('submit', handleLogin);
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) closeLoginModal();
        if (e.target === schemeModal) closeSchemeModal();
    });

    // Scheme modal
    closeSchemeModal.addEventListener('click', () => {
        schemeModal.classList.remove('show');
    });

    // Search and filters
    schemeSearch.addEventListener('input', debounce(applyFilters, 300));
    stateFilter.addEventListener('change', applyFilters);
    categoryFilter.addEventListener('change', applyFilters);
    clearFiltersBtn.addEventListener('click', clearFilters);

    // Hero search
    heroSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performHeroSearch();
        }
    });

    // Category cards
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            categoryFilter.value = category;
            applyFilters();
            document.getElementById('search').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Hamburger menu
    hamburger.addEventListener('click', () => {
        navbarMenu.classList.toggle('active');
    });

    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbarMenu.classList.remove('active');
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ============================================
// LOGIN FUNCTIONALITY
// ============================================

function openLoginModal() {
    loginModal.classList.add('show');
}

function closeLoginModal() {
    loginModal.classList.remove('show');
    loginForm.reset();
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Mock login
    if (email && password) {
        currentUser = {
            email: email,
            name: email.split('@')[0],
            loginTime: new Date()
        };
        localStorage.setItem('gsas_user', JSON.stringify(currentUser));
        updateUIForLoggedInUser();
        closeLoginModal();
        showNotification('Login successful!', 'success');
    }
}

function updateUIForLoggedInUser() {
    loginBtn.textContent = `${currentUser.name} (Logout)`;
    loginBtn.onclick = handleLogout;
    loadUserDashboard();
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem('gsas_user');
    loginBtn.textContent = 'Login';
    loginBtn.onclick = openLoginModal;
    document.getElementById('dashboard').style.display = 'none';
    showNotification('Logged out successfully!', 'success');
}

// ============================================
// SCHEME DISPLAY & FILTERING
// ============================================

function loadInitialSchemes() {
    displaySchemes(schemesData);
}

function displaySchemes(schemes) {
    if (schemes.length === 0) {
        schemesGrid.innerHTML = '<div class="no-results"><p>No schemes found. Try adjusting your filters.</p></div>';
        resultsCount.textContent = '0';
        return;
    }

    schemesGrid.innerHTML = schemes.map(scheme => createSchemeCard(scheme)).join('');
    resultsCount.textContent = schemes.length;

    // Add event listeners to scheme cards
    document.querySelectorAll('.btn-view-details').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const schemeId = parseInt(e.target.getAttribute('data-scheme-id'));
            showSchemeDetail(schemeId);
        });
    });

    document.querySelectorAll('.btn-bookmark').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const schemeId = parseInt(e.target.getAttribute('data-scheme-id'));
            toggleBookmark(schemeId, e.target);
        });
    });
}

function createSchemeCard(scheme) {
    const bookmarked = isBookmarked(scheme.id);
    return `
        <div class="scheme-card">
            <div class="scheme-header">
                <h3 class="scheme-name">${escapeHtml(scheme.name)}</h3>
                <div class="scheme-meta">
                    <span class="badge">${scheme.category.charAt(0).toUpperCase() + scheme.category.slice(1)}</span>
                    <span class="badge">${scheme.state === 'national' ? 'National' : scheme.state}</span>
                </div>
            </div>
            <div class="scheme-body">
                <p class="scheme-description">${escapeHtml(scheme.description.substring(0, 150))}...</p>
                <p class="scheme-benefits"><strong>Benefits:</strong> ${escapeHtml(scheme.benefits)}</p>
            </div>
            <div class="scheme-footer">
                <button class="btn-view-details" data-scheme-id="${scheme.id}">View Details</button>
                <button class="btn-bookmark ${bookmarked ? 'bookmarked' : ''}" data-scheme-id="${scheme.id}">
                    ${bookmarked ? '❤️' : '🤍'}
                </button>
            </div>
        </div>
    `;
}

function showSchemeDetail(schemeId) {
    const scheme = getSchemeById(schemeId);
    if (!scheme) return;

    const detailHTML = `
        <div class="scheme-detail-content">
            <h2>${escapeHtml(scheme.name)}</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin: 20px 0;">
                <div>
                    <strong>Ministry:</strong>
                    <p>${escapeHtml(scheme.ministry)}</p>
                </div>
                <div>
                    <strong>Category:</strong>
                    <p>${scheme.category.charAt(0).toUpperCase() + scheme.category.slice(1)}</p>
                </div>
                <div>
                    <strong>State:</strong>
                    <p>${scheme.state === 'national' ? 'National' : scheme.state}</p>
                </div>
                <div>
                    <strong>Status:</strong>
                    <p>${scheme.isActive ? '✓ Active' : 'Inactive'}</p>
                </div>
            </div>

            <h3 style="margin-top: 25px; margin-bottom: 10px;">Description</h3>
            <p>${escapeHtml(scheme.description)}</p>

            <h3 style="margin-top: 20px; margin-bottom: 10px;">Benefits</h3>
            <p>${escapeHtml(scheme.benefits)}</p>

            <h3 style="margin-top: 20px; margin-bottom: 10px;">Eligibility</h3>
            <p>${escapeHtml(scheme.eligibility)}</p>

            <h3 style="margin-top: 20px; margin-bottom: 10px;">Application Procedure</h3>
            <p>${escapeHtml(scheme.applicationProcedure)}</p>

            <h3 style="margin-top: 20px; margin-bottom: 10px;">Required Documents</h3>
            <p>${escapeHtml(scheme.requiredDocuments)}</p>

            <div style="margin-top: 30px; display: flex; gap: 10px;">
                <a href="${scheme.officialUrl}" target="_blank" class="btn-view-details" style="text-decoration: none; display: inline-block;">
                    Visit Official Portal
                </a>
                <button class="btn-bookmark ${isBookmarked(scheme.id) ? 'bookmarked' : ''}" data-scheme-id="${scheme.id}" style="cursor: pointer;">
                    ${isBookmarked(scheme.id) ? '❤️ Bookmarked' : '🤍 Bookmark'}
                </button>
            </div>
        </div>
    `;

    document.getElementById('schemeDetail').innerHTML = detailHTML;
    schemeModal.classList.add('show');

    // Add event listener to bookmark button in modal
    document.querySelector('#schemeDetail .btn-bookmark').addEventListener('click', (e) => {
        toggleBookmark(schemeId, e.target);
    });
}

function toggleBookmark(schemeId, element) {
    if (isBookmarked(schemeId)) {
        removeBookmark(schemeId);
        element.textContent = '🤍';
        element.classList.remove('bookmarked');
    } else {
        addBookmark(schemeId);
        element.textContent = '❤️';
        element.classList.add('bookmarked');
    }
    showNotification('Bookmark updated!', 'success');
}

// ============================================
// FILTERING FUNCTIONALITY
// ============================================

function applyFilters() {
    currentFilters.search = schemeSearch.value;
    currentFilters.category = categoryFilter.value;
    currentFilters.state = stateFilter.value;

    const results = searchSchemes(currentFilters.search, {
        category: currentFilters.category,
        state: currentFilters.state,
        active: true
    });

    displaySchemes(results);
}

function clearFilters() {
    schemeSearch.value = '';
    stateFilter.value = '';
    categoryFilter.value = '';
    currentFilters = { search: '', category: '', state: '' };
    displaySchemes(schemesData);
}

function performHeroSearch() {
    const query = heroSearch.value;
    if (query) {
        schemeSearch.value = query;
        applyFilters();
        document.getElementById('search').scrollIntoView({ behavior: 'smooth' });
    }
}

// ============================================
// FEATURED SCHEMES
// ============================================

function loadFeaturedSchemes() {
    const featured = getFeaturedSchemes();
    if (featured.length === 0) return;

    const carouselHTML = featured.map(scheme => `
        <div class="featured-card">
            <div class="featured-image">
                ${categoriesInfo[scheme.category]?.icon || '📋'}
            </div>
            <div class="featured-content">
                <h3>${escapeHtml(scheme.name)}</h3>
                <p>${escapeHtml(scheme.description.substring(0, 80))}...</p>
                <button class="btn-view-details" data-scheme-id="${scheme.id}" style="width: 100%; margin-top: 10px;">
                    Learn More
                </button>
            </div>
        </div>
    `).join('');

    featuredCarousel.innerHTML = carouselHTML;

    // Add event listeners
    document.querySelectorAll('#featuredCarousel .btn-view-details').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const schemeId = parseInt(e.target.getAttribute('data-scheme-id'));
            showSchemeDetail(schemeId);
        });
    });
}

// ============================================
// USER DASHBOARD
// ============================================

function loadUserDashboard() {
    const dashboard = document.getElementById('dashboard');
    const recommended = getRecommendedSchemes(mockUserProfile);
    const bookmarked = getBookmarkedSchemes();

    const recommendedHTML = recommended.length > 0
        ? recommended.map(scheme => `
            <div class="scheme-item">
                <h4>${escapeHtml(scheme.name)}</h4>
                <p>${escapeHtml(scheme.description.substring(0, 100))}...</p>
                <button class="btn-view-details" data-scheme-id="${scheme.id}" style="margin-top: 10px; width: 100%;">
                    View Details
                </button>
            </div>
        `).join('')
        : '<p style="color: var(--text-light);">No recommendations at this time.</p>';

    const bookmarkedHTML = bookmarked.length > 0
        ? bookmarked.map(scheme => `
            <div class="scheme-item">
                <h4>${escapeHtml(scheme.name)}</h4>
                <p>${escapeHtml(scheme.description.substring(0, 100))}...</p>
                <button class="btn-view-details" data-scheme-id="${scheme.id}" style="margin-top: 10px; width: 100%;">
                    View Details
                </button>
            </div>
        `).join('')
        : '<p style="color: var(--text-light);">No bookmarks yet. Start bookmarking schemes!</p>';

    document.getElementById('recommendedSchemes').innerHTML = recommendedHTML;
    document.getElementById('bookmarkedSchemes').innerHTML = bookmarkedHTML;

    dashboard.style.display = 'block';

    // Add event listeners
    document.querySelectorAll('#dashboard .btn-view-details').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const schemeId = parseInt(e.target.getAttribute('data-scheme-id'));
            showSchemeDetail(schemeId);
        });
    });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background-color: ${type === 'success' ? '#00a86b' : '#0066cc'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// SCROLL TO TOP BUTTON
// ============================================

const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 50px;
    height: 50px;
    background-color: var(--primary-color);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 24px;
    display: none;
    z-index: 999;
    box-shadow: var(--shadow-lg);
    transition: var(--transition);
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'block';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

scrollToTopBtn.addEventListener('mouseover', () => {
    scrollToTopBtn.style.backgroundColor = '#0052a3';
    scrollToTopBtn.style.transform = 'scale(1.1)';
});

scrollToTopBtn.addEventListener('mouseout', () => {
    scrollToTopBtn.style.backgroundColor = 'var(--primary-color)';
    scrollToTopBtn.style.transform = 'scale(1)';
});
