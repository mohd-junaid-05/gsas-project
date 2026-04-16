# Government Schemes Awareness System (GSAS)

A modern, responsive web application built with HTML, CSS, and JavaScript to help citizens discover and apply for government schemes tailored to their profiles.

## 📋 Project Structure

```
gsas-project/
├── index.html              # Main HTML file
├── css/
│   ├── styles.css         # Main stylesheet with all component styles
│   └── responsive.css     # Responsive design for mobile and tablet
├── js/
│   ├── app.js            # Main application logic and functionality
│   └── data.js           # Sample schemes data and utility functions
├── images/               # Directory for images (if needed)
├── data/                 # Directory for additional data files
└── README.md             # This file
```

## 🚀 Features

### Core Features
- **Scheme Discovery**: Browse and search government schemes across multiple categories
- **Advanced Filtering**: Filter schemes by category, state, and keywords
- **Scheme Details**: View comprehensive information about each scheme including eligibility, benefits, and application procedures
- **Bookmarking System**: Save favorite schemes for quick access
- **User Dashboard**: Personalized recommendations and bookmarked schemes (after login)
- **Responsive Design**: Fully responsive interface that works on desktop, tablet, and mobile devices

### Categories
- Agriculture
- Health
- Education
- Housing
- Employment
- Women & Child Development
- Senior Citizens
- Other

### Key Sections
1. **Hero Section**: Eye-catching banner with search functionality
2. **Categories**: Quick-access category cards
3. **Search & Filter**: Advanced filtering options
4. **Featured Schemes**: Highlighted schemes carousel
5. **User Dashboard**: Personalized recommendations and bookmarks
6. **About Section**: Information about the platform
7. **Footer**: Quick links and contact information

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with CSS variables, Grid, and Flexbox
- **JavaScript (ES6+)**: Dynamic functionality and interactivity
- **Local Storage**: Client-side data persistence for bookmarks and user sessions

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- Desktop: 1200px and above
- Tablet: 768px to 1199px
- Mobile: 480px to 767px
- Small Mobile: Below 480px

## 🎨 Design Highlights

### Color Scheme
- Primary Color: `#0066cc` (Blue)
- Secondary Color: `#00a86b` (Green)
- Accent Color: `#ff6b35` (Orange)
- Dark Background: `#1a1a2e`
- Light Background: `#f5f5f5`

### Typography
- Font Family: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- Responsive font sizes for different screen sizes
- Clear hierarchy with multiple heading levels

### Components
- Navigation Bar with sticky positioning
- Modal dialogs for login and scheme details
- Card-based layout for schemes and categories
- Grid system for responsive layouts
- Smooth animations and transitions

## 🔧 How to Use

### Opening the Application
1. Open `index.html` in a web browser
2. The application will load with all schemes displayed

### Searching for Schemes
1. Use the search bar in the hero section or search section
2. Enter keywords related to the scheme you're looking for
3. Results will update in real-time

### Filtering Schemes
1. Use the filter dropdowns to select:
   - **State**: Choose a specific state or national schemes
   - **Category**: Select a scheme category
2. Click "Clear Filters" to reset all filters

### Browsing by Category
1. Click on any category card to filter schemes by that category
2. The page will automatically scroll to the search results

### Viewing Scheme Details
1. Click "View Details" button on any scheme card
2. A modal will open with comprehensive information
3. Click the close button or outside the modal to close it

### Bookmarking Schemes
1. Click the heart icon (🤍) on any scheme card to bookmark
2. The heart will fill (❤️) when bookmarked
3. Access bookmarks from the dashboard after login

### User Login
1. Click the "Login" button in the top-right corner
2. Enter email and password (any values work for demo)
3. After login, you'll see:
   - Your name in the top-right
   - Access to the dashboard with personalized recommendations
   - Your bookmarked schemes

## 📊 Sample Data

The application includes 12 sample government schemes covering various categories:
- Pradhan Mantri Kisan Samman Nidhi (Agriculture)
- Ayushman Bharat - PMJAY (Health)
- Bhamashah Scheme (Women & Child)
- Pradhan Mantri Awas Yojana (Housing)
- Pradhan Mantri Mudra Loan Yojana (Employment)
- Mid Day Meal Scheme (Education)
- And more...

Each scheme includes:
- Name and description
- Category and state information
- Ministry details
- Benefits and eligibility criteria
- Application procedure
- Required documents
- Official portal URL

## 💾 Data Persistence

The application uses browser's Local Storage to persist:
- User login information
- Bookmarked schemes
- Filter preferences

Data is stored locally and not sent to any server.

## 🔒 Security Features

- HTML escaping to prevent XSS attacks
- Form validation for login
- Secure password handling (demo purposes)
- CSRF protection ready structure

## 🎯 Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Customization

### Adding New Schemes
Edit `js/data.js` and add new scheme objects to the `schemesData` array:

```javascript
{
    id: 13,
    name: "Scheme Name",
    category: "category",
    state: "state",
    ministry: "Ministry Name",
    description: "Description",
    benefits: "Benefits",
    eligibility: "Eligibility",
    applicationProcedure: "Procedure",
    requiredDocuments: "Documents",
    officialUrl: "https://...",
    isActive: true,
    featured: false
}
```

### Changing Colors
Edit CSS variables in `css/styles.css`:

```css
:root {
    --primary-color: #0066cc;
    --secondary-color: #00a86b;
    --accent-color: #ff6b35;
    /* ... */
}
```

### Adding New Categories
1. Add to `categoriesInfo` in `js/data.js`
2. Add corresponding HTML in `index.html`
3. Update scheme data with new category

## 🐛 Known Limitations

- Login is mock-based (no backend authentication)
- Schemes data is hardcoded (no database)
- No email notifications
- No actual application submission
- Search is client-side only

## 🚀 Future Enhancements

- Backend integration with database
- Real user authentication
- Email notifications for scheme updates
- Application submission system
- Admin dashboard for scheme management
- Multi-language support
- Analytics and reporting
- Mobile app version
- Integration with government APIs

## 📄 License

This project is created for educational purposes.

## 👥 Support

For questions or issues, please refer to the documentation or contact support.

## 🎓 Educational Use

This project demonstrates:
- HTML5 semantic structure
- CSS3 modern styling techniques
- JavaScript ES6+ features
- Responsive web design
- Local storage usage
- DOM manipulation
- Event handling
- Data filtering and searching
- Modal dialogs
- Form handling

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**Status**: Production Ready
