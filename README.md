# LABFORGER

### Forge Your Skills. Build Your Future.

**LabForger** is a web-based interactive programming learning ecosystem designed to help vocational high school students, university students, and educators learn, practice, manage, and evaluate programming activities in one integrated platform.

The platform combines structured learning paths, browser-based coding exercises, classroom management, assignments, assessments, progress tracking, gamification, and student portfolios.

---

## Overview

Learning programming requires more than reading documentation or watching tutorials. Students need a structured learning process, hands-on coding experience, immediate feedback, and opportunities to demonstrate their skills.

However, learning resources, coding environments, assignments, and classroom activities are often distributed across different platforms.

**LabForger aims to address this challenge** by integrating independent learning and structured classroom activities into one web-based ecosystem.

### Main Objectives

- Provide structured programming learning paths from beginner to advanced levels.
- Enable students to practice programming directly through a browser.
- Integrate learning materials, coding exercises, assignments, and assessments.
- Help educators manage classrooms and evaluate student progress.
- Provide student portfolios to showcase programming projects.
- Implement secure role-based access control and maintainable software architecture.

---

## Key Features

LabForger is designed around four primary user roles.

| Role               | Description                                                                            |
| ------------------ | -------------------------------------------------------------------------------------- |
| Guest              | Explore public courses, learning paths, and platform information.                      |
| Student            | Access courses, coding exercises, assignments, quizzes, and portfolios.                |
| Lecturer / Teacher | Manage classrooms, learning materials, assignments, assessments, and student progress. |
| Admin              | Manage users, verify educators, moderate content, and oversee platform activities.     |

### Learning Management

- Course catalog and course details.
- Structured learning paths.
- Learning materials and lessons.
- Enrollment management.
- Learning progress tracking.

### Interactive Coding

- Browser-based code editor using Monaco Editor.
- HTML, CSS, and JavaScript practice.
- Live code preview.
- Coding challenges and evaluation.
- Optional Visual Studio Code integration.

### Classroom Management

- Classroom creation and management.
- Classroom invitation codes.
- Assignment management.
- Quiz management.
- Submission tracking.
- Grading and feedback.
- Classroom analytics.

### Gamification and Portfolio

- Experience points (XP).
- Learning streaks.
- Achievement badges.
- Platform completion certificates.
- Student project portfolios.

### Community and Administration

- Learning discussions.
- Comments and notifications.
- Content moderation.
- Educator verification.
- User management and administrative dashboard.

---

## Technology Stack

LabForger uses the JavaScript and TypeScript ecosystem.

| Category             | Technology                              |
| -------------------- | --------------------------------------- |
| Framework            | Next.js (App Router)                    |
| Frontend             | React.js                                |
| Programming Language | TypeScript, JavaScript                  |
| Styling              | Tailwind CSS                            |
| UI Components        | shadcn/ui                               |
| Code Editor          | Monaco Editor                           |
| Backend              | Next.js Route Handlers & Server Actions |
| Database             | Supabase PostgreSQL                     |
| Authentication       | Supabase Auth                           |
| File Storage         | Supabase Storage                        |
| Database Security    | Row Level Security (RLS)                |
| Testing              | Vitest, Playwright                      |
| Code Quality         | ESLint, Prettier                        |
| Package Manager      | npm                                     |
| Deployment           | Vercel / Next.js-compatible hosting     |

---

## System Architecture

LabForger uses a modular web application architecture.

The application separates its responsibilities into several layers:

1. **Presentation Layer**  
   Handles user interfaces, navigation, and interactive components using Next.js and React.

2. **Application Layer**  
   Handles business logic, input validation, authentication checks, and application workflows through Next.js Route Handlers and Server Actions.

3. **Data Layer**  
   Uses Supabase PostgreSQL to store user profiles, courses, learning materials, classrooms, assignments, assessments, and learning progress.

4. **Authentication and Authorization Layer**  
   Uses Supabase Auth and Row Level Security to enforce access restrictions based on user roles and data ownership.

5. **Coding Workspace Layer**  
   Uses Monaco Editor for browser-based programming exercises. Initial HTML, CSS, and JavaScript previews are designed to run inside an isolated sandboxed iframe.

Security-sensitive operations must be validated on the server side. Client-side role checks are not considered sufficient authorization.

---

## Project Structure

The proposed project structure follows a modular, feature-oriented organization.

```text
labforge/
│
├── public/
│   └── assets/
│
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AccessGuard.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Navbar.tsx
│   │   └── ui/
│   │       ├── Badge.tsx
│   │       ├── Card.tsx
│   │       ├── CodeBlock.tsx
│   │       ├── Modal.tsx
│   │       ├── NeonButton.tsx
│   │       └── Toast.tsx
│   │
│   ├── features/
│   │   ├── achievements/
│   │   ├── admin/
│   │   ├── ai-tutor/
│   │   ├── analytics/
│   │   ├── auth/
│   │   ├── coding-lab/
│   │   ├── dashboard/
│   │   ├── instructor/
│   │   ├── landing/
│   │   ├── learning-paths/
│   │   └── lessons/
│   │
│   ├── services/
│   │   ├── adaptive-learning.service.ts
│   │   ├── code-runner.service.ts
│   │   ├── firebase.ts
│   │   ├── firestore.service.ts
│   │   ├── gamification.service.ts
│   │   └── storage.service.ts
│   │
│   ├── context/
│   │   └── LanguageContext.tsx
│   │
│   ├── constants/
│   │   └── seed-data.ts
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── runner/
│   └── src/
│       └── index.ts
│
├── prisma/
│   └── schema.prisma
│
├── tests/
│   └── unit/
│       ├── gamification.test.ts
│       ├── mastery.test.ts
│       └── recommendations.test.ts
│
├── .env.example
├── .gitignore
├── firebase-applet-config.json
├── firebase-blueprint.json
├── firestore.rules
├── index.html
├── metadata.json
├── package.json
├── server.ts
├── tsconfig.json
├── vite.config.ts
└── README.md
```

The structure may evolve during implementation while maintaining clear separation of responsibilities and modularity.

---

## Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js (LTS recommended)
- npm
- Git
- Supabase account

### 1. Clone Repository

```bash
git clone https://github.com/hakimrizm/labforger.git

cd labforger
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url

NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Use the actual environment variable names required by the Supabase client configuration in the repository.

Never expose Supabase service role keys or other secret credentials in client-side code or public repositories.

### 4. Run Development Server

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

### 5. Build for Production

```bash
npm run build
```

### 6. Run Production Server

```bash
npm run start
```

---

## Clean Code Standards

LabForger follows clean code practices to maintain readability, consistency, and long-term maintainability.

### 1. Meaningful Naming

Use descriptive names for variables, functions, components, and files.

### 2. Single Responsibility Principle

Each component, function, and module should have a clear responsibility.

### 3. DRY Principle

Avoid duplicated code by creating reusable components, utilities, and shared services.

### 4. Modular Architecture

Separate application features into independent modules to reduce unnecessary dependencies.

### 5. Consistent Formatting

Use ESLint and Prettier to maintain consistent coding conventions.

### 6. Error Handling

Implement appropriate validation and error handling for application workflows.

### 7. Security by Design

Validate sensitive operations on the server and enforce database access policies using Supabase RLS.

### 8. Testing

Use automated tests to verify functionality, application behavior, and access permissions.

---

## Development Roadmap

LabForger is planned to be developed incrementally through the following phases.

| Phase | Development Focus                               |
| ----- | ----------------------------------------------- |
| 1     | System architecture and design system           |
| 2     | Authentication and authorization                |
| 3     | Course management and learning paths            |
| 4     | Browser-based coding workspace                  |
| 5     | Visual Studio Code integration                  |
| 6     | Classroom and assessment management             |
| 7     | Gamification and student portfolios             |
| 8     | Community and notifications                     |
| 9     | Analytics and administration                    |
| 10    | Quality assurance, optimization, and deployment |

Features will be implemented and validated progressively.

---

## Testing

The project is designed to use:

- **Vitest:** Unit testing and application logic validation.
- **Playwright:** End-to-end testing and user workflow validation.
- **ESLint:** Static code analysis.
- **Prettier:** Code formatting consistency.

Important testing scenarios include:

- Authentication and role authorization.
- Student data privacy.
- Classroom membership validation.
- Assignment submission.
- Assessment and grading permissions.
- Coding workspace isolation.

---

## Security Considerations

Security is an important consideration in LabForger's architecture.

The proposed implementation includes:

- Server-side authorization.
- Role-Based Access Control (RBAC).
- Supabase Row Level Security (RLS).
- Private storage for restricted documents and submissions.
- Input validation and sanitization.
- Isolated execution environments for programming exercises.
- Protection of hidden test cases and assessment answers.
- Audit trails for sensitive administrative activities.

Untrusted code must never be executed directly on the main application server.

---

## Project Scope and Limitations

The initial coding workspace focuses on HTML, CSS, and JavaScript.

Support for additional programming languages requires a suitable isolated execution and evaluation environment.

Visual Studio Code integration is planned as an optional extension and is not required to access the main web application.

Certificates issued by LabForger represent platform completion certificates and are not equivalent to government-issued professional certifications or institutional accreditation.

The listed features represent the intended product scope and development plan. Their implementation status must be verified against the actual repository.

---

## Project Team

**LabForger Development Team**

| Name                    | Role           |
| ----------------------- | -------------- |
| Sharla Nathania Madina  | Project Member |
| Muhammad Rizky Hakim    | Project Member |
| Rofi Aziz Taufik Rahmat | Project Member |

Institution: **Institut Digital Ekonomi LPKIA**

Program: **Informatics Engineering**

---

## Project Information

| Information          | Details                 |
| -------------------- | ----------------------- |
| Project Name         | LabForger               |
| Category             | Educational Technology  |
| Platform             | Web Application         |
| Main Ecosystem       | JavaScript / TypeScript |
| Competition          | INFORMIND FEST Vol. II  |
| Competition Category | Clean Code              |

---

## License

License information will be determined by the project team.

---

**LabForger — Forge Your Skills. Build Your Future.**
