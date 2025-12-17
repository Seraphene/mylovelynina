# 💕 Virtual Scrapbook - Birthday Gift

A beautiful, interactive virtual scrapbook web app created as a special birthday gift. This app features a modern, responsive design with smooth animations and interactive elements.

## ✨ Features

- **Interactive Page Turning**: Smooth 3D page flip animations
- **Personalized Content**: Customizable sections for your love story
- **Photo Gallery**: Click to upload and display photos
- **Love Letters**: Dedicated sections for heartfelt messages
- **Memory Timeline**: Special moments and milestones
- **Messages from Friends**: Space for messages from loved ones
- **Birthday Wishes**: Special birthday page with confetti animation
- **Music Player**: Optional background music
- **Responsive Design**: Works perfectly on all devices
- **Touch/Swipe Support**: Mobile-friendly navigation

## 🎨 Pages Included

1. **Cover Page**: Beautiful introduction with personal photo
2. **How We Met**: The story of your first meeting
3. **First Date**: Memories of your first date
4. **Special Moments**: Timeline of important relationship milestones
5. **Photo Gallery**: Collection of your favorite photos together
6. **Love Letters**: Heartfelt messages and reasons you love her
7. **Messages from Friends**: Messages from friends and family
8. **Birthday Wishes**: Special birthday message with confetti

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- Firebase CLI installed (`npm install -g firebase-tools`)

### Installation

1. **Clone or download this project**
2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Initialize Firebase** (if not already done):
   ```bash
   firebase login
   firebase init hosting
   ```

4. **Customize the content**:
   - Edit `public/index.html` to add your personal stories
   - Replace placeholder text with your actual memories
   - Add your photos by clicking on the photo placeholders
   - Customize the love letters and messages

5. **Deploy to Firebase**:
   ```bash
   firebase deploy
   ```

## 🎯 Customization Guide

### Adding Your Photos
- Click on any photo placeholder in the app
- Select an image from your device
- The image will be automatically uploaded and displayed

### Personalizing Content
1. **Cover Page**: Update the title, subtitle, and dedication
2. **Story Sections**: Replace placeholder text with your actual memories
3. **Memory Boxes**: Fill in specific dates, places, and details
4. **Love Letters**: Write heartfelt messages about your relationship
5. **Birthday Message**: Create a special birthday wish

### Adding Music
1. Add your music file to the `public` folder
2. Update the music path in `script.js` (line with `new Audio()`)
3. The music will play when the music button is clicked

## 🎨 Styling

The app uses:
- **Fonts**: Dancing Script (for titles) and Poppins (for body text)
- **Colors**: Pink and purple gradient theme
- **Icons**: Font Awesome 6
- **Animations**: CSS3 transitions and keyframes

## 📱 Mobile Support

The app is fully responsive and includes:
- Touch/swipe navigation
- Mobile-optimized layouts
- Touch-friendly buttons and interactions

## 🔧 Technical Details

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Hosting**: Firebase Hosting
- **No Backend Required**: Pure client-side application
- **Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge)

## 💝 Usage Tips

1. **Test Locally**: Use `firebase serve` to test before deploying
2. **Backup Photos**: Keep copies of your photos in a safe place
3. **Personal Touch**: Add specific details that are meaningful to your relationship
4. **Surprise Element**: Consider adding a surprise message or video

## 🎉 Deployment

Once you're happy with your scrapbook:

1. Run `firebase deploy`
2. Share the Firebase hosting URL with your girlfriend
3. Enjoy the special moment when she sees your thoughtful gift!

## 📄 License

This project is created with love and is free to use for personal purposes.

---

**Made with ❤️ for someone special**

*Remember: The best gifts come from the heart. Take time to personalize each section with your own memories and feelings.*
