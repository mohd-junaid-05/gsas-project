// ============================================
// GOVERNMENT SCHEMES AWARENESS SYSTEM
// Sample Data
// ============================================

const schemesData = [
    {
        id: 1,
        name: "Pradhan Mantri Kisan Samman Nidhi",
        category: "agriculture",
        state: "national",
        ministry: "Ministry of Agriculture",
        description: "Direct income support scheme for farmers providing Rs. 6,000 per year in three equal installments.",
        benefits: "Rs. 6,000 per year in three installments",
        eligibility: "All landholding farmers",
        applicationProcedure: "Apply online through official portal",
        requiredDocuments: "Aadhar, Bank Account, Land Records",
        officialUrl: "https://pmkisan.gov.in",
        isActive: true,
        featured: true
    },
    {
        id: 2,
        name: "Ayushman Bharat - PMJAY",
        category: "health",
        state: "national",
        ministry: "Ministry of Labour & Employment",
        description: "Health insurance scheme providing coverage up to Rs. 5 lakhs per family per year.",
        benefits: "Rs. 5 lakhs health insurance coverage",
        eligibility: "BPL and APL families",
        applicationProcedure: "Register through PMJAY portal",
        requiredDocuments: "Aadhar, Ration Card, Income Certificate",
        officialUrl: "https://pmjay.gov.in",
        isActive: true,
        featured: true
    },
    {
        id: 3,
        name: "Bhamashah Scheme",
        category: "women",
        state: "rajasthan",
        ministry: "Ministry of Women & Child Development",
        description: "Women empowerment scheme providing financial assistance and social security.",
        benefits: "Financial assistance, pension, scholarships",
        eligibility: "Women above 18 years",
        applicationProcedure: "Apply at district office",
        requiredDocuments: "Aadhar, Bank Account, Residence Proof",
        officialUrl: "https://bhamashah.rajasthan.gov.in",
        isActive: true,
        featured: false
    },
    {
        id: 4,
        name: "Pradhan Mantri Awas Yojana",
        category: "housing",
        state: "national",
        ministry: "Ministry of Housing & Urban Affairs",
        description: "Housing scheme providing subsidized loans for home construction.",
        benefits: "Subsidized home loans up to Rs. 20 lakhs",
        eligibility: "EWS and LIG families",
        applicationProcedure: "Apply through participating banks",
        requiredDocuments: "Income Certificate, Property Documents, Aadhar",
        officialUrl: "https://pmaymis.gov.in",
        isActive: true,
        featured: true
    },
    {
        id: 5,
        name: "Pradhan Mantri Mudra Loan Yojana",
        category: "employment",
        state: "national",
        ministry: "Ministry of MSME",
        description: "Collateral-free loan scheme for small business and entrepreneurship.",
        benefits: "Loans up to Rs. 10 lakhs without collateral",
        eligibility: "Entrepreneurs and small business owners",
        applicationProcedure: "Apply through partner banks",
        requiredDocuments: "Business Plan, Aadhar, Bank Account",
        officialUrl: "https://www.mudra.org.in",
        isActive: true,
        featured: true
    },
    {
        id: 6,
        name: "Mid Day Meal Scheme",
        category: "education",
        state: "national",
        ministry: "Ministry of Education",
        description: "Free nutritious meals provided to school children.",
        benefits: "Free meals for school children",
        eligibility: "All school-going children",
        applicationProcedure: "Automatic enrollment in schools",
        requiredDocuments: "School enrollment",
        officialUrl: "https://mdms.nic.in",
        isActive: true,
        featured: false
    },
    {
        id: 7,
        name: "Indira Gandhi National Old Age Pension",
        category: "senior",
        state: "national",
        ministry: "Ministry of Social Justice",
        description: "Monthly pension for senior citizens aged 60 and above.",
        benefits: "Rs. 500-1000 monthly pension",
        eligibility: "Senior citizens above 60 years",
        applicationProcedure: "Apply at local SEWA office",
        requiredDocuments: "Age Proof, Income Certificate, Aadhar",
        officialUrl: "https://socialjustice.gov.in",
        isActive: true,
        featured: false
    },
    {
        id: 8,
        name: "Sukanya Samriddhi Yojana",
        category: "women",
        state: "national",
        ministry: "Ministry of Finance",
        description: "Savings scheme for girl child with attractive interest rates.",
        benefits: "High interest rates and tax benefits",
        eligibility: "Girls below 10 years",
        applicationProcedure: "Open account at banks/post offices",
        requiredDocuments: "Birth Certificate, Parent ID, Address Proof",
        officialUrl: "https://www.indiapost.gov.in",
        isActive: true,
        featured: false
    },
    {
        id: 9,
        name: "Deen Dayal Upadhyaya Scheme",
        category: "employment",
        state: "national",
        ministry: "Ministry of Labour",
        description: "Skill development and employment scheme for youth.",
        benefits: "Free skill training and job placement",
        eligibility: "Youth aged 18-35 years",
        applicationProcedure: "Register online on DDUGKY portal",
        requiredDocuments: "Aadhar, Educational Certificate",
        officialUrl: "https://ddugky.gov.in",
        isActive: true,
        featured: false
    },
    {
        id: 10,
        name: "Rashtriya Swasthya Bima Yojana",
        category: "health",
        state: "national",
        ministry: "Ministry of Labour",
        description: "Health insurance for unorganized workers.",
        benefits: "Rs. 30,000-1,00,000 health coverage",
        eligibility: "Unorganized workers",
        applicationProcedure: "Apply through employer",
        requiredDocuments: "Employment Certificate, Aadhar",
        officialUrl: "https://www.rsby.gov.in",
        isActive: true,
        featured: false
    },
    {
        id: 11,
        name: "Pradhan Mantri Matritva Vandana Yojana",
        category: "women",
        state: "national",
        ministry: "Ministry of Women & Child Development",
        description: "Maternity benefit scheme providing cash assistance.",
        benefits: "Rs. 5,000 cash assistance",
        eligibility: "Pregnant and lactating women",
        applicationProcedure: "Apply at ASHA/ANM center",
        requiredDocuments: "Medical Certificate, Aadhar",
        officialUrl: "https://www.pmmvy.gov.in",
        isActive: true,
        featured: false
    },
    {
        id: 12,
        name: "National Apprenticeship Promotion Scheme",
        category: "education",
        state: "national",
        ministry: "Ministry of Skill Development",
        description: "Apprenticeship training for skill development.",
        benefits: "Paid apprenticeship training",
        eligibility: "10th pass and above",
        applicationProcedure: "Apply through registered training centers",
        requiredDocuments: "Educational Certificate, Aadhar",
        officialUrl: "https://www.naps.gov.in",
        isActive: true,
        featured: false
    }
];

// Category information
const categoriesInfo = {
    agriculture: { name: "Agriculture", icon: "🌾", count: 24 },
    health: { name: "Health", icon: "🏥", count: 18 },
    education: { name: "Education", icon: "📚", count: 32 },
    housing: { name: "Housing", icon: "🏠", count: 15 },
    employment: { name: "Employment", icon: "💼", count: 22 },
    women: { name: "Women & Child", icon: "👩", count: 28 },
    senior: { name: "Senior Citizens", icon: "👴", count: 14 },
    other: { name: "Other", icon: "📋", count: 19 }
};

// States information
const statesInfo = [
    { code: "national", name: "National" },
    { code: "andhra", name: "Andhra Pradesh" },
    { code: "maharashtra", name: "Maharashtra" },
    { code: "karnataka", name: "Karnataka" },
    { code: "tamil", name: "Tamil Nadu" },
    { code: "delhi", name: "Delhi" },
    { code: "rajasthan", name: "Rajasthan" },
    { code: "punjab", name: "Punjab" },
    { code: "uttar", name: "Uttar Pradesh" },
    { code: "bihar", name: "Bihar" }
];

// User bookmarks (stored in localStorage)
let userBookmarks = JSON.parse(localStorage.getItem('gsas_bookmarks')) || [];

// Save bookmarks to localStorage
function saveBookmarks() {
    localStorage.setItem('gsas_bookmarks', JSON.stringify(userBookmarks));
}

// Add bookmark
function addBookmark(schemeId) {
    if (!userBookmarks.includes(schemeId)) {
        userBookmarks.push(schemeId);
        saveBookmarks();
    }
}

// Remove bookmark
function removeBookmark(schemeId) {
    userBookmarks = userBookmarks.filter(id => id !== schemeId);
    saveBookmarks();
}

// Check if scheme is bookmarked
function isBookmarked(schemeId) {
    return userBookmarks.includes(schemeId);
}

// Get featured schemes
function getFeaturedSchemes() {
    return schemesData.filter(scheme => scheme.featured);
}

// Get schemes by category
function getSchemesByCategory(category) {
    return schemesData.filter(scheme => scheme.category === category);
}

// Get schemes by state
function getSchemesByState(state) {
    return schemesData.filter(scheme => scheme.state === state || scheme.state === 'national');
}

// Search schemes
function searchSchemes(query, filters = {}) {
    let results = schemesData;

    // Filter by search query
    if (query) {
        const lowerQuery = query.toLowerCase();
        results = results.filter(scheme =>
            scheme.name.toLowerCase().includes(lowerQuery) ||
            scheme.description.toLowerCase().includes(lowerQuery) ||
            scheme.ministry.toLowerCase().includes(lowerQuery)
        );
    }

    // Filter by category
    if (filters.category) {
        results = results.filter(scheme => scheme.category === filters.category);
    }

    // Filter by state
    if (filters.state) {
        results = results.filter(scheme => scheme.state === filters.state || scheme.state === 'national');
    }

    // Filter by active status
    if (filters.active !== undefined) {
        results = results.filter(scheme => scheme.isActive === filters.active);
    }

    return results;
}

// Get scheme by ID
function getSchemeById(id) {
    return schemesData.find(scheme => scheme.id === parseInt(id));
}

// Get user's bookmarked schemes
function getBookmarkedSchemes() {
    return schemesData.filter(scheme => isBookmarked(scheme.id));
}

// Mock user profile for recommendations
const mockUserProfile = {
    age: 35,
    state: "maharashtra",
    occupation: "farmer",
    income: 150000,
    gender: "male",
    hasDisability: false,
    familySize: 4
};

// Get recommended schemes based on profile
function getRecommendedSchemes(profile = mockUserProfile) {
    return schemesData.filter(scheme => {
        // Simple recommendation logic
        if (profile.occupation === "farmer" && scheme.category === "agriculture") return true;
        if (profile.age > 60 && scheme.category === "senior") return true;
        if (profile.state === "maharashtra" && scheme.state === "maharashtra") return true;
        if (scheme.state === "national") return true;
        return false;
    }).slice(0, 5);
}
