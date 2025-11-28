# Nature Portfolio Landing Page

A responsive landing page converted from Figma design to Next.js. This project showcases a modern, nature-themed website with sections for inspiration, natural solutions, and footer components.

## Features

- **Responsive Design**: Optimized for all devices with Tailwind CSS.
- **Modern UI**: Clean, aesthetic design with glassmorphism effects and gradients.
- **Component-Based**: Modular React components for easy maintenance.
- **Image Optimization**: Next.js Image component for optimized loading.

## Technologies Used

- **Next.js 16**: React framework for production.
- **React 19**: Latest React features for dynamic UI.
- **Tailwind CSS 4**: Utility-first CSS framework for styling.
- **ESLint**: Code linting for better code quality.

## Getting Started

### Prerequisites

- Node.js (version 22)
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ArAnirudh2901/Nature-portfolio.git
   cd nature2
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

4. Open [http://localhost:3000](http://localhost:3000) in your browser to view the landing page.

## Project Structure

```
nature2/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js
│   └── components/
│       ├── Footer.js
│       ├── InspirationSection.js
│       └── NaturalSolutionsSection.js
├── public/
│   └── (images)
├── package.json
├── next.config.mjs
├── postcss.config.mjs
├── eslint.config.mjs
├── jsconfig.json
└── README.md
```

## Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint for code linting

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
