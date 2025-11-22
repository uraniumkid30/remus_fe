# Engineering Onboarding Guide

Welcome to the team! This guide will help you get up and running with our Remus application.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Environment Setup](#environment-setup)
3. [Project Structure](#project-structure)
4. [Development Workflow](#development-workflow)
5. [Code Standards](#code-standards)
6. [Common Tasks](#common-tasks)
7. [Troubleshooting](#troubleshooting)
8. [Resources](#resources)

---

## Prerequisites

Before you begin, ensure you have the following installed:

### Required Software
- **Node.js** (v18 or higher) - Check with `node --version`
- **Yarn** - Package manager
- **Git** - Version control
- **Xcode** (macOS only) - For iOS development
  - Command Line Tools installed
- **Android Studio** - For Android development
  - Android SDK
  - Android Emulator or physical device
- **CocoaPods** (macOS only) - iOS dependency manager
  ```bash
  sudo gem install cocoapods
  ```

### Knowledge Requirements
- React & React Native fundamentals
- TypeScript basics
- Redux Toolkit for state management
- React Navigation
- Basic understanding of mobile app development

---

## Environment Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Bethpen/remusApp.git
cd remusApp
```

### 2. Install Dependencies

```bash
# Install Node packages
yarn install

# Install iOS dependencies (macOS only)
cd ios
pod install
cd ..
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory (this file is gitignored):

```bash
# Example .env file
API_BASE_URL=https://api.example.com
# Add other environment variables as needed
```

**Note:** Check with your team lead for the actual environment values.

### 4. Verify Installation

```bash
# Check React Native setup
npx react-native doctor

# This will diagnose common issues with your environment
```

### 5. Run the Application

```bash
# Start Metro bundler
yarn start

# In a new terminal, run on iOS
yarn ios

# Or run on Android
yarn android
```

If everything is set up correctly, you should see the app running on your simulator/emulator.

---

## Project Structure

Understanding the codebase organization is crucial. Here's a walkthrough:

### High-Level Overview

```
remusApp/
├── android/              # Android native code
├── ios/                  # iOS native code
├── src/                  # Main application code
│   ├── assets/           # Static assets (images, fonts)
│   ├── features/         # Feature modules
│   ├── navigation/       # Navigation configuration
│   ├── shared/           # Shared resources
│   ├── styles/           # Global styles & theme
│   └── utils/            # Utility functions
├── App.tsx               # Root component
├── package.json          # Dependencies
└── tsconfig.json         # TypeScript configuration
```

### The `src/` Directory Deep Dive

#### **features/** - Feature-Based Architecture

Each feature is self-contained with its own screens, components, and state:

```
features/
├── auth/                 # Authentication feature
│   ├── login-screen/
│   ├── signup-screen/
│   ├── slices/          # Redux slices for auth
│   └── components/      # Auth-specific components
├── home/                # Home dashboard
├── payment/             # Payment processing
├── profile/             # User profile
└── ...
```

**Key principle:** Features are modular. Each feature owns its UI, business logic, and state.

#### **navigation/** - App Navigation

```
navigation/
├── index.tsx            # RootNavigator (conditional routing)
├── AuthStack/           # Screens for unauthenticated users
├── AppStack/            # Screens for authenticated users
└── Tabs/                # Bottom tab navigation
```

**How it works:**
- `RootNavigator` checks `state.auth.isLoggedIn` from Redux
- If `false` → Shows `AuthStack` (login, signup, etc.)
- If `true` → Shows `AppStack` (home, profile, etc.)

#### **shared/** - Shared Resources

```
shared/
├── components/          # Reusable UI components
│   ├── button/
│   ├── input-field/
│   └── ...
├── services/            # API configuration
│   ├── api.ts          # Axios instance & interceptors
│   └── url.ts          # API endpoints
├── state/               # Redux store
│   ├── store.ts        # Store configuration
│   └── slices/         # Global slices
├── constants/           # App constants
└── hooks/              # Custom hooks
```

#### **styles/** - Styling System

```
styles/
└── palette.ts           # Color definitions
```

We use **NativeWind** (TailwindCSS for React Native) for styling, supplemented by traditional StyleSheet for component-specific styles.

---

## Development Workflow

### Path Aliases (Import Shortcuts)

**Always use path aliases** instead of relative imports:

```tsx
// ❌ Bad - Relative imports
import Button from '../../../shared/components/button';

// ✅ Good - Path aliases
import Button from '@shared/components/button';
```

**Available aliases:**
- `@assets/*` → `src/assets/*`
- `@images/*` → `src/assets/images/*`
- `@features/*` → `src/features/*`
- `@shared/*` → `src/shared/*`
- `@components/*` → `src/shared/components/*`
- `@navigation/*` → `src/navigation/*`
- `@styles/*` → `src/styles/*`
- `@state/*` → `src/shared/state/*`
- `@constants/*` → `src/shared/constants/*`
- `@services/*` → `src/shared/services/*`
- `@utils/*` → `src/utils/*`

### State Management with Redux

#### Accessing State

```tsx
import { useAppSelector, RootState } from '@shared/state/store';

const MyComponent = () => {
  // ✅ Use typed selector
  const user = useAppSelector((state: RootState) => state.auth.user);

  return <Text>{user.name}</Text>;
};
```

#### Dispatching Actions

```tsx
import { useAppDispatch } from '@shared/state/store';
import { login } from '@features/auth/slices/authSlice';

const LoginScreen = () => {
  const dispatch = useAppDispatch();

  const handleLogin = () => {
    dispatch(login({
      user: { name: 'John Doe' },
      accessToken: 'token123'
    }));
  };

  return <Button onPress={handleLogin} label="Login" />;
};
```

#### Adding a New Slice

1. Create slice in feature directory: `src/features/my-feature/slices/mySlice.ts`
2. Import and add to store: `src/shared/state/store.ts`

```tsx
// In store.ts
import myFeatureReducer from '@features/my-feature/slices/mySlice';

const reducers = combineReducers({
  auth: authReducer,
  myFeature: myFeatureReducer, // Add here
});
```

3. **Persistence:** Only slices in the `whitelist` array persist to AsyncStorage.

### API Calls

#### Using the Configured Axios Instance

```tsx
import axiosInstance from '@services/api';

const fetchUserData = async () => {
  try {
    const response = await axiosInstance.get('/user/profile');
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
  }
};
```

**What happens automatically:**
- ✅ Authentication token from Redux is added to headers
- ✅ Required headers (`x-language-code`, `x-affiliate-code`) are set
- ✅ Error handling and logging

#### Custom Axios Query (for RTK Query)

```tsx
import { axiosBaseQuery } from '@services/api';

export const myApi = createApi({
  baseQuery: axiosBaseQuery,
  endpoints: (builder) => ({
    // your endpoints
  }),
});
```

### Styling Components

#### Option 1: NativeWind (Recommended)

```tsx
import { View, Text } from 'react-native';

const MyComponent = () => (
  <View className="flex-1 bg-white p-4">
    <Text className="text-accent text-lg font-bold">
      Hello World
    </Text>
  </View>
);
```

**Custom colors** from `tailwind.config.js`:
- `bg-accent`, `text-accent` → Primary blue (#0099FF)
- `bg-darkAccent` → Darker blue (#007CCF)
- `text-text` → Text color (#000915)
- See `tailwind.config.js` for full palette

#### Option 2: StyleSheet + Palette

```tsx
import { View, Text, StyleSheet } from 'react-native';
import { palette } from '@styles/palette';

const MyComponent = () => (
  <View style={styles.container}>
    <Text style={styles.text}>Hello World</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.white,
    padding: 16,
  },
  text: {
    color: palette.accent,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
```

### Creating Components

#### Using the Component Generator Script

Navigate to where you want to create the component and run:

```bash
# From src/shared/components/ or any feature's components/
bash ../../createComponent.sh my-new-component

# This creates:
# my-new-component/
#   ├── index.tsx
#   └── styles.ts
```

The script:
- Converts `my-new-component` → `MyNewComponent` (PascalCase)
- Creates boilerplate with StyleSheet setup

#### Component Best Practices

```tsx
import React from 'react';
import { View, Text } from 'react-native';
import styles from './styles';

interface MyComponentProps {
  title: string;
  onPress?: () => void;
}

const MyComponent: React.FC<MyComponentProps> = ({ title, onPress }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

export default React.memo(MyComponent); // Memoize if performance-critical
```

---

## Code Standards

### TypeScript

- **Always** define interfaces for component props
- Use TypeScript strictly - avoid `any` types
- Leverage type inference from Redux (`RootState`, `AppDispatch`)

### Component Structure

```tsx
// 1. Imports
import React from 'react';
import { View } from 'react-native';

// 2. Types/Interfaces
interface Props {
  title: string;
}

// 3. Component
const MyComponent: React.FC<Props> = ({ title }) => {
  // 4. Hooks
  const dispatch = useAppDispatch();

  // 5. Handlers
  const handlePress = () => {
    // logic
  };

  // 6. Render
  return <View />;
};

// 7. Export
export default MyComponent;
```

### Naming Conventions

- **Components:** PascalCase (`LoginScreen`, `Button`)
- **Files:** kebab-case for directories (`login-screen/`), PascalCase or camelCase for files
- **Functions:** camelCase (`handleLogin`, `fetchUserData`)
- **Constants:** UPPER_SNAKE_CASE (`API_BASE_URL`)

### Git Workflow

1. **Branch from `dev`:**
   ```bash
   git checkout dev
   git pull origin dev
   git checkout -b your-name-feature-description
   ```

2. **Make changes, commit frequently:**
   ```bash
   git add .
   git commit -m "feat: add user profile screen"
   ```

3. **Push and create PR:**
   ```bash
   git push origin your-name-feature-description
   # Create PR on GitHub targeting `dev` branch
   ```

4. **Commit message format:**
   - `feat:` New feature
   - `fix:` Bug fix
   - `refactor:` Code refactoring
   - `style:` Styling changes
   - `docs:` Documentation
   - `test:` Tests

---

## Common Tasks

### Task 1: Adding a New Screen

**Example: Creating a "Settings" screen**

1. **Create screen component:**
   ```bash
   cd src/features/settings
   bash ../../createComponent.sh settings-screen
   ```

2. **Build the component:**
   ```tsx
   // src/features/settings/settings-screen/index.tsx
   import React from 'react';
   import { View, Text } from 'react-native';
   import styles from './styles';

   const SettingsScreen = () => {
     return (
       <View style={styles.container}>
         <Text>Settings Screen</Text>
       </View>
     );
   };

   export default SettingsScreen;
   ```

3. **Add to navigation:**
   ```tsx
   // In src/navigation/AppStack/index.tsx or Tabs/index.tsx
   import SettingsScreen from '@features/settings/settings-screen';

   <Stack.Screen
     name="Settings"
     component={SettingsScreen}
   />
   ```

### Task 2: Making an API Call

**Example: Fetching user profile**

1. **Create API function:**
   ```tsx
   // src/features/profile/api/profileApi.ts
   import axiosInstance from '@services/api';

   export const getUserProfile = async () => {
     const response = await axiosInstance.get('/user/profile');
     return response.data;
   };
   ```

2. **Use in component:**
   ```tsx
   import { useEffect, useState } from 'react';
   import { getUserProfile } from './api/profileApi';

   const ProfileScreen = () => {
     const [profile, setProfile] = useState(null);

     useEffect(() => {
       const fetchProfile = async () => {
         try {
           const data = await getUserProfile();
           setProfile(data);
         } catch (error) {
           console.error('Failed to fetch profile:', error);
         }
       };

       fetchProfile();
     }, []);

     // Render profile...
   };
   ```

### Task 3: Adding Global State

**Example: Theme preference**

1. **Create slice:**
   ```tsx
   // src/shared/state/slices/themeSlice.ts
   import { createSlice } from '@reduxjs/toolkit';

   interface ThemeState {
     isDarkMode: boolean;
   }

   const initialState: ThemeState = {
     isDarkMode: false,
   };

   const themeSlice = createSlice({
     name: 'theme',
     initialState,
     reducers: {
       toggleTheme: (state) => {
         state.isDarkMode = !state.isDarkMode;
       },
     },
   });

   export const { toggleTheme } = themeSlice.actions;
   export default themeSlice.reducer;
   ```

2. **Add to store:**
   ```tsx
   // src/shared/state/store.ts
   import themeReducer from './slices/themeSlice';

   const reducers = combineReducers({
     auth: authReducer,
     theme: themeReducer, // Add here
   });

   // If you want to persist it:
   const persistConfig = {
     key: 'root',
     storage: AsyncStorage,
     whitelist: ['appState', 'theme'], // Add 'theme' here
   };
   ```

3. **Use in components:**
   ```tsx
   import { useAppSelector, useAppDispatch } from '@shared/state/store';
   import { toggleTheme } from '@state/slices/themeSlice';

   const ThemeToggle = () => {
     const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
     const dispatch = useAppDispatch();

     return (
       <Button
         label={isDarkMode ? 'Light Mode' : 'Dark Mode'}
         onPress={() => dispatch(toggleTheme())}
       />
     );
   };
   ```

### Task 4: Using Shared Components

**Example: Using the Button component**

```tsx
import Button from '@shared/components/button';
import { palette } from '@styles/palette';

const MyScreen = () => {
  const handlePress = () => {
    console.log('Button pressed');
  };

  return (
    <>
      {/* Primary button with gradient */}
      <Button
        label="Submit"
        variant="primary"
        onPress={handlePress}
        loading={false}
      />

      {/* Secondary button with custom colors */}
      <Button
        label="Cancel"
        variant="secondary"
        onPress={handlePress}
        borderColor={palette.accent}
        textColor={palette.accent}
      />

      {/* Button with icon */}
      <Button
        label="Next"
        variant="primary"
        onPress={handlePress}
        icon={<ArrowIcon />}
        iconPosition="right"
      />
    </>
  );
};
```

**Common shared components:**
- `button` - Primary/secondary buttons with loading states
- `input-field` - Text input with customization
- `email-input`, `password-input`, `phone-input` - Specialized inputs
- `dropdown` - Select/picker component
- `notification-card` - Notification UI
- `page-wrapper` - Screen container with consistent layout

### Task 5: Adding Native Dependencies

**Example: Adding a new library with native code**

```bash
# 1. Install the package
yarn install react-native-awesome-library

# 2. For iOS - Install pods
cd ios
pod install
cd ..

# 3. For Android - Usually auto-linked, but check library docs

# 4. Rebuild the app
# Stop Metro bundler (Ctrl+C)
yarn ios
# or
yarn android
```

**Note:** Always reach out to your superior to approve any library or package before it is installed.

---

## Troubleshooting

### Common Issues

#### Issue: Metro bundler cache issues
```bash
# Clear cache and restart
yarn start -- --reset-cache
```

#### Issue: iOS build fails
```bash
# Clean build and reinstall pods
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
yarn ios
```

#### Issue: Android build fails
```bash
# Clean Android build
cd android
./gradlew clean
cd ..
yarn run android
```

#### Issue: TypeScript path aliases not working
- Check `tsconfig.json` and `babel.config.js` have matching aliases
- Restart your IDE/editor
- Restart Metro bundler

#### Issue: Redux state not persisting
- Verify slice is in the `whitelist` array in `src/shared/state/store.ts`
- Check AsyncStorage isn't cleared on app restart (dev setting)

#### Issue: App crashes on startup
1. Check error logs in Metro bundler console
2. Look for missing environment variables
3. Verify native dependencies are installed (pods for iOS)
4. Check for syntax errors in recently changed files

### Getting Help

1. **Check error logs:** Metro bundler, Xcode console, or Android Logcat
2. **Ask the team:** We have a Slack/Discord channel for tech questions
3. **Documentation:** Refer to [React Native docs](https://reactnative.dev/docs/getting-started)
4. **Debugging:** Use React DevTools and Reactotron for debugging

---

## Resources

### Official Documentation
- [React Native](https://reactnative.dev/docs/getting-started)
- [React Navigation](https://reactnavigation.org/docs/getting-started)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [NativeWind](https://www.nativewind.dev/)
- [Figma Link](https://www.figma.com/design/rqymYPwElEEDCERY7j6PEj/Remus-new?node-id=731-1699&p=f&t=WAGDAmeZq8rcuE0p-0)

### Project-Specific
- **API Documentation** - [Ask team lead for link]
- **Design System** - [Ask team lead for Figma/design files]

---

## Next Steps

Now that you're set up, here's what to do next:

1. ✅ **Run the app** - Get it running on both iOS and Android
2. ✅ **Explore the codebase** - Browse through `src/features` to understand existing features
3. ✅ **Read existing code** - Look at `src/features/auth` or `src/features/home` as examples
4. ✅ **Make a small change** - Try modifying text or adding a button to get comfortable
5. ✅ **Pick your first ticket** - Talk to your team lead about a starter task
6. ✅ **Ask questions** - Don't hesitate to reach out to the team!

Welcome aboard! We're excited to have you on the team. 🚀
