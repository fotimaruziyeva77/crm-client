# CRM Admin Panel - Programming Learning Center

A modern, responsive CRM admin panel built with Next.js, TypeScript, and TailwindCSS for managing a programming learning center.

## 🚀 Features

### ✅ Completed Features

- **Responsive Layout**: Mobile-friendly sidebar navigation with collapsible menu
- **Dashboard**:
  - Statistics cards showing total students, teachers, courses, and revenue
  - Interactive charts using Recharts (pie chart for payments, bar chart for course progress)
- **Students Management**:
  - Comprehensive table with search and filter functionality
  - Student information including ID, name, course, status, and progress
  - Responsive design that works on all screen sizes
- **Navigation**: Clean sidebar with icons for all main sections
- **Header**: Professional header with app title and user avatar
- **Placeholder Pages**: Ready-to-implement pages for Teachers, Courses, Payments, Reports, and Settings

### 🎨 Design Features

- **Modern UI**: Clean, minimal design with white background and shadowed cards
- **Responsive Design**: Mobile-optimized with collapsible sidebar
- **TailwindCSS**: Utility-first CSS framework for consistent styling
- **Icons**: Lucide React icons for better visual experience
- **Charts**: Interactive data visualization with Recharts

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.3 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS 4
- **Charts**: Recharts
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with sidebar and header
│   ├── page.tsx            # Dashboard page
│   ├── students/
│   │   └── page.tsx        # Students management page
│   ├── teachers/
│   │   └── page.tsx        # Teachers placeholder page
│   ├── courses/
│   │   └── page.tsx        # Courses placeholder page
│   ├── payments/
│   │   └── page.tsx        # Payments placeholder page
│   ├── reports/
│   │   └── page.tsx        # Reports placeholder page
│   └── settings/
│       └── page.tsx        # Settings placeholder page
└── components/
    ├── Sidebar.tsx         # Navigation sidebar component
    ├── Header.tsx          # Top header component
    ├── StatsCards.tsx      # Dashboard statistics cards
    ├── ChartsSection.tsx   # Dashboard charts section
    └── StudentsTable.tsx   # Students table with search/filter
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd crm-admin-panel
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📱 Responsive Design

The application is fully responsive and includes:

- **Mobile Navigation**: Collapsible sidebar with hamburger menu
- **Responsive Tables**: Tables that adapt to different screen sizes
- **Flexible Grid**: Stats cards and charts that stack on mobile
- **Touch-Friendly**: Large touch targets for mobile devices

## 🎯 Key Components

### Dashboard

- **Stats Cards**: Display key metrics with icons and trend indicators
- **Payment Status Chart**: Pie chart showing paid/unpaid/partial payments
- **Course Progress Chart**: Bar chart showing course completion rates

### Students Page

- **Search Functionality**: Search by name, email, or course
- **Status Filtering**: Filter by Active, Inactive, or Completed status
- **Progress Tracking**: Visual progress bars for each student
- **Responsive Table**: Mobile-friendly table design

### Navigation

- **Sidebar**: Clean navigation with icons and active state indicators
- **Header**: Professional header with notifications and user profile
- **Mobile Menu**: Hamburger menu for mobile devices

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Customization

The application uses TailwindCSS for styling, making it easy to customize:

- **Colors**: Modify the color scheme in the components
- **Layout**: Adjust spacing and sizing using Tailwind utilities
- **Components**: Add new components following the existing patterns

## 📊 Data

Currently uses static dummy data for demonstration. The structure is ready for backend integration:

- **Students**: 8 sample students with various statuses and progress
- **Charts**: Sample data for payments and course progress
- **Stats**: Mock statistics for dashboard cards

## 🚀 Future Enhancements

The placeholder pages are ready for implementation:

- **Teachers Management**: Add teacher profiles, assignments, and performance tracking
- **Course Management**: Implement course catalog, curriculum, and materials
- **Payment System**: Add payment processing, invoicing, and financial reporting
- **Analytics**: Expand reporting with detailed analytics and custom reports
- **Settings**: Add system configuration and user management

## 📄 License

This project is created for educational purposes and demonstration of modern web development practices.

---

Built with ❤️ using Next.js, TypeScript, and TailwindCSS
