# Contact List Application

A modern, intuitive contact management application built with React. Search, add, and organize your contacts with ease.

## 🚀 Live Demo

**Deployed URL:** [Will be available after deployment]

## ✨ Features

### Core Functionality
- **View Contacts**: Display a beautiful grid of contact cards with names, phone numbers, and emails
- **Search Contacts**: Real-time search functionality to filter contacts by name
- **Add New Contacts**: Intuitive modal dialog to add new contacts with form validation
- **Delete Contacts**: Remove contacts with a smooth hover interaction

### UX Enhancements
- **Responsive Design**: Fully responsive layout that works seamlessly on mobile, tablet, and desktop
- **Smooth Animations**: Polished transitions and hover effects for a premium feel
- **Empty States**: Thoughtful empty states for better user guidance
- **Color-coded Avatars**: Dynamic gradient avatars with initials for visual distinction
- **Form Validation**: Client-side validation with helpful error messages
- **Toast Notifications**: User feedback for actions like adding or deleting contacts

## 🛠️ Technologies Used

### Core Framework & Build Tools
- **React 18.3.1**: Modern React with hooks for state management
- **TypeScript**: Type safety and better developer experience
- **Vite**: Lightning-fast build tool and development server

### UI & Styling
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **shadcn/ui**: High-quality, accessible React components
- **Radix UI**: Unstyled, accessible component primitives
- **Lucide React**: Beautiful, consistent icon library

### State & Data Management
- **React Hooks**: useState for local state management
- **TanStack Query**: Ready for future API integration

### Why These Libraries?
- **shadcn/ui**: Provides accessible, customizable components that match modern design standards
- **Tailwind CSS**: Enables rapid prototyping and maintains a consistent design system
- **TypeScript**: Catches errors early and improves code maintainability
- **Lucide React**: Offers a comprehensive, well-designed icon set

## 📋 Design Choices & Assumptions

### Design System
- **Color Palette**: Indigo to purple gradient for a modern, professional look
- **Typography**: Clear hierarchy with sufficient contrast for readability
- **Spacing**: Generous whitespace for a clean, uncluttered interface
- **Shadows & Borders**: Subtle depth indicators for card-based layout

### Assumptions Made
1. **Data Storage**: Contacts are stored in local React state (not persisted). In production, this would integrate with a backend API
2. **Contact Structure**: Each contact requires name, phone, and email (all required fields)
3. **Phone Format**: Accepts any phone format as users may have international contacts
4. **Email Validation**: Basic email format validation using regex
5. **Unique IDs**: Generated using timestamps (in production, would use UUIDs or database IDs)
6. **Search**: Case-insensitive search by name only
7. **Delete Confirmation**: No confirmation dialog to maintain simplicity (could be added based on user feedback)

### Product Decisions
- **Prioritized Simplicity**: Clean, focused interface without feature bloat
- **Mobile-First**: Responsive design works on all screen sizes
- **Accessibility**: Used semantic HTML and ARIA labels where appropriate
- **Error Handling**: Graceful error states with helpful messages
- **Visual Feedback**: Toast notifications for all user actions

## 🏃 Running Locally

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. **Clone the repository**
```bash
git clone https://github.com/adarshmishrakgp/ContactList.git
cd ContactList
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

4. **Open in browser**
Navigate to `http://localhost:8080` (or the port shown in your terminal)

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 🚀 Deployment

This project is deployed on Lovable/Vercel. To deploy your own version:

1. Push code to GitHub
2. Import project in Vercel/Netlify
3. Deploy with default settings

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── ContactCard.tsx  # Individual contact card component
│   └── AddContactDialog.tsx # Modal for adding contacts
├── pages/
│   ├── Index.tsx        # Main contact list page
│   └── NotFound.tsx     # 404 page
├── hooks/
│   └── use-toast.ts     # Toast notification hook
├── lib/
│   └── utils.ts         # Utility functions
├── App.tsx              # App wrapper with routing
├── index.css            # Global styles & design system
└── main.tsx             # Application entry point
```

## 🔮 Future Enhancements

- **Backend Integration**: Connect to a REST API or GraphQL endpoint
- **Persistent Storage**: Save contacts to a database
- **Edit Functionality**: Allow editing existing contacts
- **Categories/Tags**: Organize contacts into groups
- **Import/Export**: CSV import/export functionality
- **Favorites**: Mark contacts as favorites
- **Advanced Search**: Search by email, phone, or tags
- **Dark Mode Toggle**: Manual theme switching
- **Sorting Options**: Sort by name, date added, etc.
- **Pagination**: Handle large contact lists efficiently

## 👨‍💻 Development Notes

### AI Usage
This project was built with AI assistance (Lovable) for rapid prototyping and component generation. All code has been reviewed, tested, and represents best practices in React development.

### Code Quality
- TypeScript for type safety
- ESLint for code consistency
- Component-based architecture
- Proper prop typing
- Semantic HTML
- Accessible UI components

## 📝 License

MIT License - feel free to use this project for learning or as a template.

---

**Developer:** Adarsh Mishra  
**GitHub:** https://github.com/adarshmishrakgp/ContactList
