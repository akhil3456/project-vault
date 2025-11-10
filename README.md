# ProjectVault – Student Project Repository

A full-featured, responsive web application for students to showcase their projects. Built with pure HTML, CSS, and JavaScript - no backend required!

## 🌟 Features

- **7 Complete Pages**: Home, Gallery, Details, Submit, Search, About, and Contact
- **Dark/Light Mode**: Toggle between themes with preference saved in LocalStorage
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **LocalStorage Integration**: All projects are stored locally in the browser
- **Search & Filter**: Find projects by name, technology, or department
- **Form Validation**: Real-time validation for all forms
- **Smooth Animations**: Beautiful hover effects and transitions
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support

## 📁 Project Structure

```
ProjectVault/
│
├── index.html          # Home page with hero section
├── gallery.html        # Project gallery page
├── details.html        # Individual project details page
├── submit.html         # Project submission form
├── search.html         # Search and filter page
├── about.html          # About page
├── contact.html        # Contact form page
├── style.css           # Main stylesheet (dark/light mode, responsive)
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🚀 Getting Started

1. **Open the Project**: Simply open `index.html` in your web browser
2. **No Installation Required**: Everything runs client-side - no server needed!
3. **Start Using**: Navigate through the pages and submit your first project

## 📖 Usage Guide

### Submitting a Project

1. Navigate to the **Submit** page
2. Fill in all required fields:
   - Student Name
   - Project Title
   - Department/Year
   - Technologies Used (comma-separated)
   - Project Description
   - GitHub/Demo Link (optional)
3. Click **Submit Project**
4. Your project will be saved to LocalStorage and appear in the Gallery

### Viewing Projects

- **Gallery Page**: Browse all submitted projects
- **Search Page**: Use the search bar or filter by technology
- **Details Page**: Click "View Details" on any project card

### Theme Toggle

- Click the moon/sun icon in the navigation bar
- Your theme preference is automatically saved
- The theme persists across page reloads

## 🎨 Features Breakdown

### Home Page (`index.html`)
- Hero section with call-to-action buttons
- Feature cards explaining ProjectVault
- Recent projects preview (last 6 projects)

### Gallery Page (`gallery.html`)
- Grid layout displaying all projects
- Project cards with title, student name, technologies, and description
- "View Details" button for each project
- Project count display

### Details Page (`details.html`)
- Full project information
- Technology tags
- Project description
- Links to GitHub or demo (if provided)
- Back to gallery navigation

### Submit Page (`submit.html`)
- Comprehensive form with validation
- Real-time error messages
- Success message after submission
- Form reset functionality

### Search Page (`search.html`)
- Search bar for project names, student names, or technologies
- Technology filter dropdown
- Dynamic results display
- Results count indicator

### About Page (`about.html`)
- Information about ProjectVault
- Key features list
- Benefits for students
- Call-to-action buttons

### Contact Page (`contact.html`)
- Contact form with validation
- Contact information display
- Success message after submission

## 💾 Data Storage

All projects are stored in the browser's LocalStorage under the key `projects`. The data structure:

```javascript
{
  id: "project_1234567890_abc123",
  studentName: "John Doe",
  projectTitle: "My Awesome Project",
  department: "Computer Science, 3rd Year",
  technologies: "HTML, CSS, JavaScript",
  description: "A detailed project description...",
  link: "https://github.com/username/project",
  dateSubmitted: "2024-01-15T10:30:00.000Z"
}
```

## 🎯 Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Customization

### Changing Colors

Edit the CSS variables in `style.css`:

```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    /* ... more variables */
}
```

### Adding More Technologies

Edit the filter dropdown in `search.html`:

```html
<option value="YourTechnology">YourTechnology</option>
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## ♿ Accessibility Features

- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Screen reader friendly
- High contrast mode support
- Reduced motion support

## 🎨 Design Features

- Modern card-based UI
- Smooth hover effects
- Fade-in animations
- Gradient backgrounds
- Box shadows and borders
- Professional color scheme
- Clean typography

## 📝 Notes

- **No Backend**: All data is stored locally in the browser
- **Data Persistence**: Projects persist until browser data is cleared
- **No External Dependencies**: Pure HTML, CSS, and JavaScript
- **Cross-Browser**: Works in all modern browsers

## 🐛 Troubleshooting

**Projects not showing?**
- Check browser console for errors
- Ensure LocalStorage is enabled
- Try clearing browser cache and reloading

**Theme not saving?**
- Check if LocalStorage is enabled
- Try refreshing the page

**Form validation not working?**
- Ensure JavaScript is enabled
- Check browser console for errors

## 📄 License

This project is open source and available for educational purposes.

## 🙏 Credits

Built with ❤️ for students to showcase their amazing projects!

---

**Enjoy using ProjectVault!** 🚀

