# Creative Portfolio

A modern, minimalist portfolio website showcasing creative work with smooth animations and responsive design.

## Technologies

This project is built with:

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- shadcn/ui components

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```sh
# Clone the repository
git clone <your-repo-url>

# Navigate to the project directory
cd folio-flare-factory-main

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:8080`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/         # Page components
├── assets/        # Images and static files
├── lib/           # Utility functions
└── hooks/         # Custom React hooks
```

## Customization

### Fonts

The project uses:
- Outfit (Display font)
- Inter (Body text)
- JetBrains Mono (Monospace)

You can change these in `src/index.css`

### Colors

Color scheme is defined using CSS variables in `src/index.css`. Modify the `:root` and `.dark` selectors to customize the theme.

### Content

Update the content in `src/pages/Index.tsx` and replace images in `src/assets/` with your own work.

## Deployment

Build the project for production:

```sh
npm run build
```

The built files will be in the `dist/` directory, ready to deploy to any static hosting service (Vercel, Netlify, GitHub Pages, etc.).

## License

MIT
