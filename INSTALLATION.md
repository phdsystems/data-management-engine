# Installation Guide

## Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

## Setup Steps

1. **Clone/Extract the project**
   ```bash
   cd data-management-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to http://localhost:3000

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run test` - Run test suite
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage
- `npm run lint` - Run ESLint
- `npm run storybook` - Start Storybook documentation
- `npm run generate:component` - Generate new component

## Project Structure

See `docs/ARCHITECTURE.md` for detailed information about the project structure and conventions.

## Getting Started

1. Visit `/dashboard` to see the main dashboard
2. Go to `/data-management` to manage your datasets
3. Check `/api-connections` for API integrations

## Development Tips

- Use the component generator: `npm run generate:component MyComponent [feature-name]`
- Follow the feature-based architecture pattern
- Write tests for all new components
- Use Storybook for component documentation
- Follow the established naming conventions

## Troubleshooting

If you encounter any issues:

1. Make sure you have the correct Node.js version
2. Clear node_modules and reinstall: `rm -rf node_modules && npm install`
3. Check the console for any error messages
4. Refer to the documentation in the `docs/` folder

Happy coding! 🚀

