# Student Lead Management App (Mini CRM)

A React Native mobile application built with Expo for managing student leads. This app allows users to add, view, and manage student information with status tracking.

## Features

✅ **Add Student Leads** - Form with validation for name, phone, email, and status
✅ **Lead List Display** - View all leads with FlatList and pull-to-refresh
✅ **Lead Details** - View full information about each lead
✅ **Status Tracking** - Track lead status (New, Contacted, Interested, Converted, Lost)
✅ **Delete Functionality** - Remove leads with confirmation
✅ **Local Storage** - Data persists using AsyncStorage
✅ **Modern Navigation** - Tab navigation + Stack navigation for details
✅ **Form Validation** - Real-time validation for all input fields
✅ **Clean UI** - Minimal, professional design with Expo Vector Icons

## Tech Stack

- **Framework**: React Native with Expo
- **Router**: Expo Router (file-based routing)
- **State Management**: React Context API
- **Storage**: AsyncStorage
- **Navigation**: React Navigation (Tab + Stack)
- **Icons**: Expo Vector Icons (Ionicons)
- **Language**: TypeScript

## Project Structure

```
frontend/
├── app/
│   ├── _layout.tsx              # Root layout with Context Provider
│   ├── (tabs)/
│   │   ├── _layout.tsx          # Tab navigator configuration
│   │   ├── index.tsx            # Leads list screen
│   │   └── add.tsx              # Add lead form screen
│   └── lead/
│       └── [id].tsx             # Lead details screen (modal)
├── components/
│   └── LeadCard.tsx             # Lead list item component
├── context/
│   └── LeadsContext.tsx         # Global state management
├── types/
│   └── Lead.ts                  # TypeScript interfaces
├── utils/
│   ├── storage.ts               # AsyncStorage utilities
│   └── validation.ts            # Form validation logic
└── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- Yarn or npm
- Expo Go app on your mobile device

### Installation

1. **Install dependencies**:
   ```bash
   cd frontend
   yarn install
   ```

2. **Start the development server**:
   ```bash
   yarn start
   ```

3. **Run on device**:
   - Scan the QR code with Expo Go (Android) or Camera app (iOS)
   - Or press `a` for Android emulator / `i` for iOS simulator

## Usage Guide

### Adding a Lead
1. Tap on the "Add Lead" tab at the bottom
2. Fill in the form:
   - **Name**: Required, minimum 2 characters
   - **Phone**: Required, valid phone format
   - **Email**: Required, valid email format
   - **Status**: Select from 5 options (New, Contacted, Interested, Converted, Lost)
3. Tap "Add Lead" button
4. Lead will be saved and you'll be redirected to the list

### Viewing Leads
1. The "Leads" tab shows all your student leads
2. Pull down to refresh the list
3. Each card shows:
   - Student name with avatar icon
   - Contact information (email, phone)
   - Status badge with color coding
   - Creation date
4. Tap on any lead card to view details

### Viewing Lead Details
1. Tap on a lead from the list
2. View full information including:
   - Contact details
   - Current status
   - Creation date and time
3. Option to delete the lead

### Deleting a Lead
1. Open lead details
2. Tap "Delete Lead" button at the bottom
3. Confirm deletion in the alert dialog
4. Lead will be removed permanently

## Data Model

### Lead Interface
```typescript
interface Lead {
  id: string;              // Unique identifier (timestamp)
  name: string;            // Student full name
  phone: string;           // Contact phone number
  email: string;           // Email address
  status: LeadStatus;      // Current lead status
  createdAt: string;       // ISO date string
}

type LeadStatus = 'New' | 'Contacted' | 'Interested' | 'Converted' | 'Lost';
```

## Form Validation Rules

- **Name**: 
  - Required field
  - Minimum 2 characters
  
- **Phone**: 
  - Required field
  - Valid phone format (numbers, +, -, spaces, parentheses)
  - Minimum 7 characters
  
- **Email**: 
  - Required field
  - Valid email format (name@domain.com)

## Status Color Coding

- 🔵 **New**: Blue (#3B82F6)
- 🟠 **Contacted**: Orange (#F59E0B)
- 🟣 **Interested**: Purple (#8B5CF6)
- 🟢 **Converted**: Green (#10B981)
- 🔴 **Lost**: Red (#EF4444)

## Key Features Implementation

### Navigation Architecture
- **Tab Navigation**: Bottom tabs for main features (Leads List & Add Lead)
- **Stack Navigation**: Modal presentation for lead details
- **File-based Routing**: Using Expo Router for clean navigation structure

### State Management
- **Context API**: Global state for leads data
- **AsyncStorage**: Persistent local storage
- **Automatic Refresh**: List updates after add/delete operations

### UI/UX Highlights
- Pull-to-refresh on leads list
- Empty state with helpful message
- Loading indicators for async operations
- Confirmation dialogs for destructive actions
- Keyboard-aware forms with proper handling
- Safe area support for notched devices
- Touch-optimized with proper hit areas

## Available Scripts

- `yarn start` - Start the Expo development server
- `yarn android` - Run on Android device/emulator
- `yarn ios` - Run on iOS simulator
- `yarn web` - Run in web browser
- `yarn lint` - Run ESLint

## Future Enhancements

Potential features to add:
- Edit lead functionality
- Search and filter leads
- Sort by different criteria
- Export leads data
- Lead notes/comments
- Date of last contact
- Follow-up reminders
- Statistics dashboard
- Multi-select and batch operations

## Troubleshooting

### App won't start
- Clear the cache: `expo start -c`
- Reinstall dependencies: `rm -rf node_modules && yarn install`

### Data not persisting
- Check if AsyncStorage is properly installed
- Verify device storage permissions

### Navigation issues
- Ensure Expo Router is properly configured
- Check that all screens are in the correct folders

## License

This project is for educational purposes.

## Author

Built with React Native & Expo
