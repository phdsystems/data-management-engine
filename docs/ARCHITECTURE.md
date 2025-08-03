# Architecture Documentation

## Overview

This application follows a feature-based architecture pattern, organizing code by business features rather than technical layers.

## Folder Structure

```
src/
├── app/           # Application-wide setup and configuration
├── shared/        # Reusable components, hooks, and utilities
├── features/      # Feature-specific code organized by domain
├── assets/        # Static assets
├── config/        # Configuration files
├── routes/        # Routing configuration
└── tests/         # Test utilities and setup
```

## Features

Each feature is self-contained and includes:

- **Components**: UI components specific to the feature
- **Hooks**: Custom hooks for feature logic
- **Services**: API calls and business logic
- **Store**: State management (Redux slices)
- **Pages**: Route components
- **Types**: TypeScript definitions
- **Utils**: Feature-specific helpers

## State Management

We use Redux Toolkit for state management with the following patterns:

- Each feature has its own slice
- Async logic is handled with createAsyncThunk
- Selectors are co-located with slices

## Testing Strategy

- Unit tests for components and hooks
- Integration tests for features
- E2E tests for critical user flows
- Storybook for component documentation

## Code Organization Principles

1. **Feature-based**: Group by business domain
2. **Co-location**: Keep related code together
3. **Dependency direction**: Features can only import from shared, not from other features
4. **Single responsibility**: Each module has one clear purpose

