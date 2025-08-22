# QR Code Generator with Logo & Data Embedding

A Vercel-ready QR code generator with logo support, data embedding, and permanent local storage. Generate self-contained QR codes that store additional data independently from any server.

## ✨ Enhanced Features

✅ **No Server Dependencies**: Pure client-side application  
✅ **Logo Support**: Add custom logos to QR codes with adjustable sizes  
✅ **Data Embedding**: Embed JSON data directly into QR codes for self-contained scanning  
✅ **Quick Templates**: Pre-built templates for common use cases  
✅ **Permanent Storage**: QR codes stored in browser localStorage and JSON  
✅ **Self-Contained QR Codes**: All data stored within the QR code itself  
✅ **Customizable**: Adjust size, colors, error correction levels  
✅ **Search & Filter**: Find saved QR codes quickly  
✅ **Export/Import**: Backup and restore your QR code collection  
✅ **Responsive Design**: Works on desktop and mobile  
✅ **Vercel Ready**: Deploy instantly to Vercel

## 🎯 Key Capabilities

### **Logo Integration**
- Upload any image file as a logo
- Adjustable logo sizes (20%, 25%, 30%)
- Automatic logo positioning with white background
- Logo data preserved in saved QR codes

### **Data Embedding**
- Embed additional JSON data directly into QR codes
- Self-contained: No server needed for data retrieval
- Perfect for business cards, event info, feedback forms
- Data viewable in collection management

### **Quick Templates**
- **Join via QR Code**: Meeting invitations with embedded details
- **Feedback via QR Code**: Feedback forms with metadata
- **Contact Info**: vCard format for contact sharing
- **WiFi Access**: WiFi credentials for easy connection
- **Event Details**: Calendar events with full information

## Quick Start

1. **Clone or Download** this project
2. **Deploy to Vercel**: 
   ```bash
   vercel --prod
   ```
3. **Local Development**:
   ```bash
   # Open index.html in your browser
   # or serve with any static file server
   python -m http.server 3000
   # or
   npx serve .
   ```

## Usage

### Generate QR Code with Logo
1. Enter any URL or text in the input field
2. Upload a logo image (optional)
3. Customize size, colors, and error correction
4. Add embedded JSON data (optional)
5. Click "Generate QR Code"
6. Download or save to your collection

### Quick Templates
Click any template button to instantly generate:
- **Join via QR Code**: For meeting invitations
- **Feedback via QR Code**: For collecting feedback
- **Contact Info**: For business cards
- **WiFi Access**: For network sharing
- **Event Details**: For calendar events

### Data Embedding Examples
```json
// Meeting Invitation
{
  "type": "meeting_invite",
  "platform": "Google Meet",
  "organizer": "Your Organization",
  "timestamp": "2025-08-22T10:00:00Z"
}

// Business Contact
{
  "name": "John Doe",
  "company": "Tech Corp",
  "email": "john@techcorp.com",
  "phone": "+1234567890"
}

// Event Information
{
  "event": "Product Launch",
  "date": "2025-09-15",
  "location": "Convention Center",
  "tickets": "https://tickets.example.com"
}
```

### Manage Collection
- **Search**: Use the search bar to find specific QR codes
- **Download**: Click download on any saved QR code
- **Regenerate**: Quickly recreate any saved QR code
- **Delete**: Remove unwanted QR codes
- **Export**: Download your entire collection as JSON
- **Import**: Restore from a previously exported JSON file

## Technical Details

### Storage Method
- **Primary**: Browser localStorage (immediate access)
- **Secondary**: JSON export file (backup/transfer)
- **Format**: Base64 encoded PNG images with metadata
- **Data Embedding**: Self-contained within QR code (no server required)
- **Logo Storage**: Logo images preserved with QR code data

### QR Code Data Structure
When scanned, embedded QR codes contain:
```json
{
  "url": "https://example.com",
  "timestamp": "2025-08-22T10:00:00Z",
  "embedded": {
    "type": "meeting_invite",
    "platform": "Google Meet",
    "organizer": "Your Organization"
  },
  "generator": "QR Code Generator v2.0"
}
```

### File Structure
```
├── index.html          # Main HTML file
├── style.css           # Styling
├── script.js           # Application logic
├── qrcodes.json        # JSON schema/example
├── vercel.json         # Vercel configuration
├── package.json        # Project metadata
└── README.md           # This file
```

### Dependencies
- **QR Code Library**: qrcode.js (loaded via CDN)
- **No build process required**
- **No server-side code**

## Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Other Static Hosts
This project works with any static file hosting:
- Netlify
- GitHub Pages  
- Firebase Hosting
- AWS S3 + CloudFront
- Any web server

## Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+  
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Storage Limits

- **localStorage**: ~5-10MB per domain
- **Estimated capacity**: 100-500 QR codes (depending on size/complexity)
- **Recommendation**: Use export feature for backup

## Security Features

- No data sent to external servers
- All processing happens locally
- XSS protection headers (Vercel deployment)
- Content Security Policy ready

## Customization

### Colors & Styling
Edit `style.css` to change:
- Color schemes
- Layout
- Typography  
- Responsive breakpoints

### Functionality
Edit `script.js` to add:
- New QR code options
- Additional export formats
- Custom storage backends
- Analytics integration

## API Reference

### Main QRCodeGenerator Class

```javascript
// Generate QR code
await qrGenerator.generateQRCode()

// Save current QR code
qrGenerator.saveQRCode()

// Export all data
qrGenerator.exportAllData()

// Import data
qrGenerator.importData(jsonString)
```

## Troubleshooting

### QR Code Won't Generate
- Check internet connection (CDN dependency)
- Verify input text is not empty
- Try different browser

### Storage Issues  
- Clear browser cache/localStorage
- Check available storage space
- Use export feature before clearing

### Vercel Deployment Issues
- Ensure all files are committed
- Check vercel.json configuration
- Verify static file paths

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use in personal and commercial projects.

---

**Made with ❤️ for the community**
