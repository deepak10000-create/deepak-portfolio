# Professional Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Modern Design** - Clean, professional UI with smooth animations
- 📱 **Fully Responsive** - Works perfectly on all devices
- ⚡ **Fast Performance** - Optimized with Next.js and modern web technologies
- 🌙 **Dark Theme** - Professional dark color scheme
- 📧 **Contact Form** - Functional contact section
- 🎯 **SEO Optimized** - Built with SEO best practices
- 🔄 **Smooth Animations** - Beautiful scroll animations using Framer Motion

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Personal Information

Update your personal details in the following files:

- `src/components/Hero.tsx` - Update name, title, and description
- `src/components/About.tsx` - Update about section and contact info
- `src/components/Contact.tsx` - Update contact details and social links

### Projects

Update your projects in `src/components/Projects.tsx`:

```typescript
const projects = [
  {
    id: 1,
    title: 'Your Project Name',
    description: 'Project description...',
    image: '/path/to/image',
    technologies: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/yourusername/project',
    live: 'https://yourproject.com',
    featured: true
  },
  // Add more projects...
];
```

### Skills

Update your skills in `src/components/Skills.tsx`:

```typescript
const skillCategories = [
  {
    title: 'Frontend Development',
    icon: <Code size={24} />,
    skills: [
      { name: 'React', level: 90 },
      { name: 'TypeScript', level: 85 },
      // Add more skills...
    ]
  },
  // Add more categories...
];
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms

This project can be deployed to any platform that supports Next.js:

- Netlify
- AWS Amplify
- DigitalOcean
- Railway

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Main page
│   │   └── layout.tsx        # Root layout
│   ├── components/
│   │   ├── Navbar.tsx        # Navigation bar
│   │   ├── Hero.tsx          # Hero section
│   │   ├── About.tsx         # About section
│   │   ├── Projects.tsx      # Projects showcase
│   │   ├── Skills.tsx        # Skills section
│   │   ├── Contact.tsx       # Contact section
│   │   └── Footer.tsx        # Footer
│   └── globals.css           # Global styles
├── public/                   # Static assets
├── package.json
└── README.md
```

## Contributing

Feel free to fork this project and customize it for your own portfolio!

## License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using Next.js and TypeScript
