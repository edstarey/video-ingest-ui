# Video Ingest UI

A modern React frontend application for video management and upload, built with TypeScript and Tailwind CSS.

## 🚀 Features

- **Authentication System**: Secure login/logout with JWT token management
- **Video Upload**: Drag-and-drop interface with real-time progress tracking
- **Video Gallery**: Responsive grid layout with search and filtering
- **Video Player**: Built-in video playback capabilities
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Type Safety**: Full TypeScript implementation
- **Testing**: Comprehensive test suite with Jest and Testing Library
- **CI/CD**: GitHub Actions pipeline for automated testing and deployment

## 🛠️ Tech Stack

- **Frontend Framework**: React 18+ with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with custom design system
- **State Management**: Zustand for global state, React Query for server state
- **Routing**: React Router v6 with protected routes
- **Forms**: React Hook Form with Zod validation
- **Testing**: Jest, Testing Library, 80% coverage requirement
- **Code Quality**: ESLint, Prettier, TypeScript strict mode

## 📋 Prerequisites

- Node.js 18.0.0 or higher
- npm 9.0.0 or higher
- Access to the Video Ingest API at `https://api.video-ingest.com`

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
cd video-ingest-ui
make setup
```

### 2. Environment Configuration

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
VITE_API_BASE_URL=https://api.video-ingest.com
VITE_APP_TITLE=Video Ingest UI
VITE_APP_VERSION=1.0.0
```

### 3. Start Development Server

```bash
make dev
```

The application will be available at `http://localhost:3000`

## 📖 Available Commands

### Development
```bash
make dev          # Start development server
make build        # Build for production
make preview      # Preview production build
```

### Code Quality
```bash
make lint         # Run ESLint
make lint-fix     # Fix ESLint issues
make format       # Format code with Prettier
make type-check   # Run TypeScript type checking
```

### Testing
```bash
make test         # Run tests
make test-watch   # Run tests in watch mode
make test-coverage # Run tests with coverage report
```

### Quality Gates
```bash
make quality-check # Run all quality checks (lint, format, type-check, test-coverage)
```

### Utilities
```bash
make clean        # Clean build artifacts and dependencies
make setup        # Initial project setup
```

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Basic UI components (buttons, inputs, etc.)
│   ├── layout/         # Layout components (header, sidebar, etc.)
│   └── ...
├── pages/              # Page components
├── services/           # API services and external integrations
├── providers/          # React context providers
├── hooks/              # Custom React hooks
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
├── assets/             # Static assets
└── test/               # Test utilities and setup
```

## 🔐 Authentication

The application uses JWT-based authentication with the following flow:

1. User logs in with email/password
2. API returns JWT token and refresh token
3. Tokens are stored in localStorage
4. API requests include Authorization header
5. Automatic token refresh on expiration
6. Protected routes redirect to login when unauthenticated

## 📱 API Integration

The application integrates with the Video Ingest API:

- **Base URL**: `https://api.video-ingest.com`
- **Authentication**: `POST /api/auth/login`
- **User Profile**: `GET /api/auth/profile`
- **Video Upload**: `POST /api/videos/upload`
- **Video List**: `GET /api/videos`
- **Video Details**: `GET /api/videos/{id}`

## 🧪 Testing

### Running Tests

```bash
# Run all tests
make test

# Run tests in watch mode
make test-watch

# Generate coverage report
make test-coverage
```

### Coverage Requirements

- **Minimum Coverage**: 80% for branches, functions, lines, and statements
- **Test Types**: Unit tests, integration tests, component tests
- **Testing Tools**: Jest, Testing Library, MSW for API mocking

### Writing Tests

Tests should be placed alongside components:

```
src/components/video-upload/
├── video-upload.tsx
├── video-upload.test.tsx
└── __tests__/
    └── video-upload.integration.test.tsx
```

## 🚀 Deployment

### GitHub Actions CI/CD

The project includes automated CI/CD pipeline:

1. **Quality Checks**: Lint, format, type-check, test coverage
2. **Build**: Create production build
3. **Deploy Staging**: Auto-deploy `develop` branch
4. **Deploy Production**: Auto-deploy `main` branch

### Manual Deployment

```bash
# Build for production
make build

# Deploy to staging
make deploy-staging

# Deploy to production
make deploy-prod
```

## 🎨 Design System

### Colors
- **Primary**: Blue palette for main actions
- **Secondary**: Gray palette for secondary elements
- **Success**: Green for success states
- **Warning**: Yellow for warnings
- **Error**: Red for error states

### Components
- Consistent button variants (primary, secondary, outline, ghost)
- Form inputs with validation states
- Cards and layouts with proper spacing
- Loading states and error boundaries

## 🔧 Configuration

### TypeScript
- Strict mode enabled
- Path mapping for clean imports
- Comprehensive type definitions

### ESLint
- TypeScript rules
- React hooks rules
- Accessibility rules (jsx-a11y)
- Custom rules for code quality

### Prettier
- Consistent code formatting
- Tailwind CSS class sorting
- Import organization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Run quality checks: `make quality-check`
5. Commit your changes: `git commit -m 'Add amazing feature'`
6. Push to the branch: `git push origin feature/amazing-feature`
7. Open a Pull Request

### Code Standards

- Follow TypeScript strict mode
- Use kebab-case for file names
- Write comprehensive tests
- Follow the established component patterns
- Update documentation for new features

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:

1. Check the documentation
2. Search existing issues
3. Create a new issue with detailed information
4. Contact the development team

## 🔄 Changelog

See [CHANGELOG.md](CHANGELOG.md) for a detailed history of changes.

---

Built with ❤️ by the Video Ingest team
