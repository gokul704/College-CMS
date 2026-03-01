# CollegeCMS - Indian College Management System

A comprehensive, modern college management system specifically designed for Indian engineering colleges and universities. This platform provides complete administrative functionality with Indian academic context and terminology.

## 🎯 Indian Academic Context

### 🎓 Indian-Specific Features
- **Indian Grading System**: SGPA/CGPA calculation with O, A+, A, B+, B, C+, C, D, F grades
- **Semester Pattern**: Odd and Even semester academic calendar
- **AICTE Compliance**: Built to meet AICTE and NAAC accreditation requirements
- **Indian Categories**: Support for General, OBC, SC, ST, EWS categories
- **Roll Numbers**: Indian roll number format (e.g., 21CS001)
- **Academic Years**: 2023-24 format academic year system
- **Indian Departments**: CSE, ECE, ME, CE, IT, and other Indian engineering branches

### 🇮🇳 Indian Terminology
- **Marks** instead of Grades
- **End Semester** instead of Final Exams
- **Internal/External** assessment system
- **Backlog** subjects tracking
- **Lab/Theory** credit separation
- **Designation** instead of Title (Professor, Associate Professor, Assistant Professor)
- **Admission** instead of Enrollment

## 🚀 Features

### 🎓 Core Functionality
- **Multi-Role Access**: Admin, Student, and Faculty portals with role-based permissions
- **Student Management**: Complete student information system with admission, marks, and academic tracking
- **Course Management**: Course scheduling, semester planning, and academic records
- **Faculty Management**: Faculty profiles, course assignments, and workload tracking
- **Department Management**: Academic department administration and program management
- **Financial Management**: Tuition fees, scholarships, and billing
- **Grade Management**: SGPA/CGPA calculation, mark entry, and transcript generation
- **Schedule Management**: Class timetables, room allocation, and calendar integration

### 🎨 Modern UI/UX
- **Indian Theme**: Orange and amber color scheme reflecting Indian educational institutions
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Beautiful Interface**: Modern, clean design with Tailwind CSS
- **Interactive Components**: Rich UI components with smooth transitions
- **Accessibility**: WCAG 2.1 compliant with keyboard navigation support

### 🔧 Technical Features
- **TypeScript**: Full type safety and better development experience
- **Component Architecture**: Reusable, modular UI components
- **Mock Data System**: Comprehensive Indian mock data for development and testing
- **Search & Filtering**: Advanced search and filtering capabilities
- **Export Functionality**: Data export and reporting features
- **Error Handling**: Comprehensive error pages and error boundaries

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin portal pages
│   │   ├── students/      # Student management
│   │   ├── faculty/       # Faculty management
│   │   ├── courses/       # Course management
│   │   └── departments/   # Department management
│   ├── student/           # Student portal pages
│   │   ├── courses/       # Course enrollment
│   │   ├── grades/        # Mark viewing
│   │   ├── schedule/      # Class schedule
│   │   └── finance/       # Fee information
│   ├── faculty/           # Faculty portal pages
│   │   ├── courses/       # Course management
│   │   ├── students/      # Student roster
│   │   ├── grades/        # Mark management
│   │   └── schedule/      # Teaching schedule
│   ├── login/             # Authentication pages
│   ├── register/          # User registration
│   ├── forgot-password/   # Password recovery
│   ├── not-found.tsx      # 404 error page
│   ├── error.tsx          # Error boundary page
│   └── page.tsx           # Landing page
├── components/            # Reusable UI components
│   ├── layout/            # Layout components
│   │   ├── navbar.tsx     # Navigation bar
│   │   ├── sidebar.tsx    # Sidebar navigation
│   │   └── main-layout.tsx # Main layout wrapper
│   └── ui/                # shadcn/ui components
│       ├── button.tsx     # Button component
│       ├── card.tsx       # Card component
│       ├── input.tsx      # Input component
│       ├── label.tsx      # Label component
│       └── table.tsx      # Table component
└── lib/                   # Utility libraries
    ├── indian-mock-data.ts # Indian-specific mock data
    ├── mock-data.ts        # General mock data
    └── utils.ts           # Utility functions
```

## 🛠️ Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with Indian color scheme
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Development**: Vercel Turbopack

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd college-cms
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 Demo Accounts

The application includes mock authentication for testing:

- **Admin**: `principal@college.edu` / `password123`
- **Student**: `rahul.patel@college.edu` / `password123`  
- **Faculty**: `priya.sharma@college.edu` / `password123`

## 📊 Indian Academic System

### Grading System
- **O (Outstanding)**: 90-100 marks (Grade Points: 10)
- **A+ (Excellent)**: 80-89 marks (Grade Points: 9)
- **A (Very Good)**: 70-79 marks (Grade Points: 8)
- **B+ (Good)**: 60-69 marks (Grade Points: 7)
- **B (Average)**: 55-59 marks (Grade Points: 6)
- **C+ (Below Average)**: 50-54 marks (Grade Points: 5)
- **C (Poor)**: 45-49 marks (Grade Points: 4)
- **D (Very Poor)**: 40-44 marks (Grade Points: 2)
- **F (Fail)**: Below 40 marks (Grade Points: 0)

### Academic Calendar
- **Odd Semester**: July/August - December
- **Even Semester**: January - May/June
- **End Semester Exams**: November and April/May
- **Internal Assessments**: Mid-semester and continuous evaluation

### Credit System
- **Theory Credits**: 1 credit = 1 hour per week
- **Lab Credits**: 1 credit = 2-3 hours per week
- **Total Credits**: 160-180 credits for B.E. program
- **SGPA**: Semester Grade Point Average
- **CGPA**: Cumulative Grade Point Average

## 📊 Database Schema

For production deployment, refer to the `SUPABASE_SETUP.md` file which contains:
- Complete database schema for Indian college student management
- Table definitions with Indian academic context
- Row Level Security policies
- Performance indexes
- Authentication setup

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks

### Component Development

The project uses a component-first architecture:
- Use shadcn/ui components as base
- Extend with custom components as needed
- Follow TypeScript best practices
- Maintain accessibility standards
- Use Indian color scheme (orange, amber, yellow)

### Mock Data System

The comprehensive Indian mock data system includes:
- Indian student names and contexts
- Realistic Indian academic data
- Helper functions for Indian academic calculations
- Easy to extend for new features
- AICTE compliance data structures

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

```bash
npm run build
npm run start
```

The application is optimized for deployment on any platform supporting Node.js.

## 🔐 Security Features

- Role-based access control
- Input validation and sanitization
- XSS protection
- CSRF protection
- Secure authentication flow
- Data encryption capabilities
- AICTE compliance features

## 📱 Responsive Design

The application is fully responsive:
- Mobile-first design approach
- Touch-friendly interfaces
- Adaptive layouts
- Performance optimized
- Indian color scheme optimization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the documentation
- Review the demo accounts
- Create an issue for bugs
- Contact the development team

---

Built with ❤️ for Indian Engineering Colleges and Universities. 🇮🇳
