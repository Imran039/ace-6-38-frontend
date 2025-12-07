# Campaign Management System

A complete, production-ready frontend implementation for a campaign management product built on top of Argon Dashboard Pro Material UI.

## Overview

This implementation provides a full-featured campaign management system with:

- **Public-facing pages**: Landing page, campaign viewing, and QR code scanning
- **Business dashboard**: Campaign creation, editing, viewing, and management
- **Authentication**: Simple auth system with business and regular user roles
- **Mock API**: MSW (Mock Service Worker) for development without backend
- **Responsive design**: Mobile-first, accessible, and production-ready

## Features

### A. Authentication
- Simple auth context supporting `login/logout/currentUser`
- Mock login for business and regular users
- Protected routes for business functionality

### B. Routing
- **Public routes**:
  - `/` - Landing page
  - `/campaign/:id` - Public campaign view/claim
  - `/scan` - QR code scanner simulation

- **Protected business routes**:
  - `/business` - Dashboard
  - `/business/campaigns` - Campaign list
  - `/business/campaigns/new` - Create campaign
  - `/business/campaigns/:id/edit` - Edit campaign
  - `/business/campaigns/:id/view` - View campaign details

### C. Business Functionality
- Create/Edit/View campaigns with:
  - Campaign details (title, description, dates, budget)
  - Asset upload (image/video) with preview
  - Multiple reward configuration (trigger, label, amount, limit)
  - Publish/draft toggle
  - Validation using react-hook-form + yup
  - Autosave draft functionality
  - Delete with confirmation modal

### D. Public User Experience
- Landing page with hero, features, and "How it works" sections
- Public campaign view with reward claiming
- QR code scanner simulation
- Reward validation and limit enforcement

### E. State & API
- Axios-based API client
- Custom hooks: `useCampaigns`, `useCampaign`, `useBusinessCampaigns`
- MSW handlers for all CRUD operations
- Mock seed data with example campaigns

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

Or if you encounter peer dependency issues:

```bash
npm install --legacy-peer-deps
```

### 2. Configure Brand Colors

1. Place your color screenshot at `/public/assets/colors-screenshot.png` (optional, for reference)
2. Edit `src/styles/brand-vars.css` and fill in your brand color values:

```css
:root {
  --brand-1: #5e72e4;  /* Your primary brand color */
  --brand-2: #667eea;  /* Your secondary brand color */
  --accent: #f093fb;   /* Your accent color */
  /* ... fill in all variables */
}
```

### 3. Add Placeholder Assets (Optional)

Place placeholder images in `/public/assets/`:
- `hero-placeholder.jpg` - For landing page hero
- `users-placeholder.jpg` - For users section
- `campaign-placeholder-1.jpg` - For campaign cards
- `campaign-placeholder-2.jpg` - For campaign cards
- `campaign-video-1.mp4` - For video campaigns

These are referenced but will gracefully degrade if missing.

### 4. Initialize MSW (First Time Only)

MSW requires a service worker file. Run this once:

```bash
npx msw init public/ --save
```

This creates the `public/mockServiceWorker.js` file needed for MSW to work.

### 5. Run Development Server

```bash
npm start
```

The MSW mock server will automatically start in development mode. No separate process needed.

### 6. Run Tests

```bash
npm test
```

Tests are included for:
- `CampaignList` component
- `CampaignForm` component
- `CampaignView` component

## Demo Credentials

### Business User
- Email: `business@example.com`
- Password: `business123`

### Regular User
- Email: `user@example.com`
- Password: `user123`

## Project Structure

```
src/
├── api/
│   ├── apiClient.js          # Axios API client
│   ├── mockData.js           # Seed data
│   ├── mockHandlers.js       # MSW request handlers
│   └── mockServer.js         # MSW setup
├── components/
│   ├── CampaignCard/         # Campaign card component
│   ├── CampaignForm/         # Campaign form component
│   ├── CampaignList/         # Campaign list component
│   ├── CampaignView/         # Campaign view component
│   ├── Navbar/               # Navigation bar
│   ├── Footer/                # Footer component
│   └── Scanner/               # QR scanner component
├── context/
│   └── AuthContext.jsx        # Authentication context
├── hooks/
│   ├── useCampaigns.js       # Hook for fetching campaigns
│   ├── useCampaign.js        # Hook for single campaign
│   └── useBusinessCampaigns.js # Hook for business operations
├── pages/
│   ├── Landing/               # Landing page
│   ├── Business/
│   │   ├── Dashboard/         # Business dashboard
│   │   ├── Login/             # Login page
│   │   └── Campaigns/
│   │       ├── List/          # Campaign list page
│   │       ├── NewEdit/       # Create/Edit page
│   │       └── View/          # View campaign page
│   └── Public/
│       ├── CampaignView/      # Public campaign view
│       └── Scan/              # Scanner page
├── styles/
│   ├── brand-vars.css         # Brand color variables
│   └── global.css             # Global styles
├── tests/
│   ├── CampaignList.test.jsx
│   ├── CampaignForm.test.jsx
│   └── CampaignView.test.jsx
├── App.js                      # Main app component
├── router.jsx                  # Routing configuration
└── index.js                    # Entry point
```

## Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:3001/api
```

In production, set this to your actual API URL. The MSW mock server only runs in development.

## Deployment

### Static Hosting (Netlify/Vercel)

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `build` folder to your hosting provider

3. Set environment variables:
   - `REACT_APP_API_URL` - Your production API URL

### Build Configuration

The project uses `react-scripts` which handles all build configuration. No additional setup needed.

## Key Implementation Details

### Color System
- All colors use CSS variables from `brand-vars.css`
- No hardcoded colors in components
- Safe fallbacks provided (e.g., `var(--brand-1, #5e72e4)`)
- Video overlays use configurable opacity variables

### Accessibility
- Semantic HTML throughout
- ARIA labels and roles where needed
- Keyboard navigation support
- Visible focus states
- Screen reader friendly

### Responsive Design
- Mobile-first approach
- Breakpoints: mobile, tablet, desktop
- Flexible grid layouts
- Touch-friendly interactions

### Form Validation
- Uses `react-hook-form` for form management
- `yup` for schema validation
- User-friendly error messages
- Client-side validation before submission

### API Mocking
- MSW (Mock Service Worker) for API mocking
- Handlers for all CRUD operations
- Realistic delays and error handling
- Seed data included for testing

## Testing

The test suite uses:
- React Testing Library
- Jest (via react-scripts)
- MSW for API mocking in tests

Run tests with:
```bash
npm test
```

## Troubleshooting

### MSW Not Working
- Ensure you're in development mode (`NODE_ENV=development`)
- Check browser console for MSW initialization messages
- Verify `api/mockServer.js` is imported in `index.js`

### Colors Not Appearing
- Check that `brand-vars.css` has values filled in
- Verify `global.css` is imported in `App.js` or `index.js`
- Check browser DevTools to see if CSS variables are loaded

### Import Errors
- Ensure all dependencies are installed: `npm install`
- Check that file paths match the project structure
- Verify Argon Dashboard components are available in `components/`

## Next Steps

1. **Connect to Real API**: Replace MSW handlers with actual API calls
2. **Add Real Authentication**: Integrate with your auth provider
3. **Add Image Upload**: Implement actual file upload to storage service
4. **Add QR Code Generation**: Integrate QR code library for real QR generation
5. **Add Analytics**: Integrate analytics tracking
6. **Add More Tests**: Expand test coverage for edge cases

## License

This implementation is built on top of Argon Dashboard Pro Material UI. Please refer to the original Argon Dashboard license for usage terms.

## Support

For issues related to:
- **Argon Dashboard**: See [Argon Dashboard documentation](https://www.creative-tim.com/product/argon-dashboard-pro-mui)
- **This Implementation**: Check the code comments and component documentation

---

**Note**: This is a frontend-only implementation. Backend API integration is required for production use.

