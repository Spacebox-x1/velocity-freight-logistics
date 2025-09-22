# Velocity Freight Logistics

A modern, responsive web application for logistics and freight management built with React and Three.js.

## 🚀 Features

- **Modern UI/UX**: Clean, professional design with smooth animations
- **3D Visualizations**: Interactive Three.js scenes for enhanced user experience
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Real-time Tracking**: Shipment tracking functionality
- **Contact Forms**: Integrated contact and newsletter subscription forms
- **Service Showcase**: Comprehensive display of logistics services
- **Testimonials**: Customer feedback and reviews section

## 🛠️ Tech Stack

- **Frontend**: React 18.2.0
- **3D Graphics**: Three.js 0.158.0
- **Styling**: Tailwind CSS 3.3.0
- **Build Tool**: Create React App
- **Package Manager**: npm

## 📁 Project Structure

```
velocity-freight-logistics/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── About.js
│   │   ├── Contact.js
│   │   ├── Footer.js
│   │   ├── Hero.js
│   │   ├── Navbar.js
│   │   ├── Services.js
│   │   ├── Testimonials.js
│   │   ├── ThreeScene.js
│   │   ├── TrackingSection.js
│   │   └── index.js
│   ├── styles/
│   ├── utils/
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (version 6 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd velocity-freight-logistics
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

### Building for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

## 🎨 Components Overview

### Core Components

- **Navbar**: Responsive navigation with mobile menu
- **Hero**: Landing section with 3D animations and call-to-action
- **Services**: Service offerings with icons and descriptions
- **TrackingSection**: Shipment tracking functionality
- **About**: Company information with 3D visualizations
- **Testimonials**: Customer reviews and feedback
- **Contact**: Contact form and company information
- **Footer**: Links, newsletter signup, and social media

### 3D Components

- **ThreeScene**: Reusable Three.js component for 3D animations
  - Hero animations: Truck, ship, and plane models
  - About animations: Geometric shapes

## 🎯 Key Features

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Flexible grid layouts
- Touch-friendly navigation

### Animations
- CSS animations for UI elements
- Three.js 3D animations
- Smooth scrolling navigation
- Hover effects and transitions

### Performance
- Optimized Three.js rendering
- Lazy loading for 3D components
- Efficient state management
- Minimal bundle size

## 🎨 Styling

The project uses Tailwind CSS with custom configurations:

- **Custom Colors**: Primary blue, orange, and teal palettes
- **Custom Animations**: Bounce, float, drift, and movement animations
- **Component Classes**: Reusable utility classes for buttons and layouts

## 🔧 Configuration

### Tailwind CSS
Custom configuration in `tailwind.config.js`:
- Extended color palette
- Custom animations and keyframes
- Responsive breakpoints

### Three.js
3D scene configuration:
- Perspective camera setup
- Lighting configuration
- Material and geometry definitions
- Animation loops

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🚀 Deployment

### Netlify
1. Build the project: `npm run build`
2. Deploy the `build` folder to Netlify

### Vercel
1. Connect your GitHub repository
2. Vercel will automatically build and deploy

### Other Platforms
The built files in the `build` folder can be deployed to any static hosting service.

## 🔮 Future Enhancements

- [ ] Supabase integration for backend services
- [ ] Real-time tracking API integration
- [ ] User authentication and dashboard
- [ ] Advanced 3D animations
- [ ] PWA capabilities
- [ ] Multi-language support
- [ ] Advanced analytics

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📞 Contact

**Velocity Freight Logistics**
- Email: info@velocityfreightlogistics.help
- Phone: +1 (380) 254-1883
- Address: 7300 Alum Creek Drive, Suite L12, Columbus, OH 43217

## 🙏 Acknowledgments

- Three.js for 3D graphics
- Tailwind CSS for styling framework
- React team for the amazing framework
- All contributors and supporters
