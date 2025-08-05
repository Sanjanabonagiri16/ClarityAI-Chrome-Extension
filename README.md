# 🤖 ClarityAI-Chrome extension - Chrome Extension

A powerful Chrome extension that uses AI to summarize and simplify web content, making information more digestible for everyone.

## ✨ Features

### 🎯 Core Functionality
- **Smart Text Extraction**: Automatically extracts main content from any webpage
- **AI-Powered Summarization**: Creates concise summaries in bullet points or paragraphs
- **Simplification Mode**: Rewrites complex content in simple, accessible language
- **Multiple Language Levels**: Choose from Age 5, 10, 15, or Adult explanations
- **Flexible Output Formats**: Bullet points, numbered lists, or paragraphs

### 🎨 User Experience
- **Modern UI**: Clean, responsive design with light/dark theme support
- **Voice Narration**: Text-to-speech functionality for accessibility
- **Copy & Share**: Easy copying and sharing of AI responses
- **Settings Persistence**: Your preferences are saved across sessions

### 🔧 Technical Features
- **Chrome Extension Manifest V3**: Modern, secure extension architecture
- **OpenAI API Integration**: Powered by GPT-3.5-turbo
- **Content Script Injection**: Smart text extraction from any webpage
- **Background Service Worker**: Handles extension lifecycle and events

## 🚀 Installation

### Prerequisites
- Google Chrome browser
- OpenAI API key (get one at [OpenAI Platform](https://platform.openai.com/api-keys))

### Step-by-Step Installation

1. **Download the Extension**
   ```bash
   git clone https://github.com/your-username/ai-web-simplifier.git
   cd ai-web-simplifier
   ```

2. **Load in Chrome**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the extension folder

3. **Get Your API Key**
   - Visit [OpenAI Platform](https://platform.openai.com/api-keys)
   - Create a new API key
   - Copy the key (starts with `sk-`)

4. **Configure the Extension**
   - Click the extension icon in your Chrome toolbar
   - Enter your OpenAI API key
   - Click "Save Key"

## 📖 Usage

### Basic Usage
1. **Navigate to any webpage** with content you want to simplify
2. **Click the extension icon** in your Chrome toolbar
3. **Choose your mode**:
   - 📝 **Summarize**: Get key points in a concise format
   - 🧠 **Explain Simply**: Rewrite content in simple terms
4. **Select options**:
   - Language level (Age 5, 10, 15, or Adult)
   - Output format (Bullet points, Paragraph, or Numbered list)
5. **Click "Extract & Process"** to get your AI response

### Advanced Features
- **Voice Narration**: Click the 🔊 button to hear the response
- **Copy to Clipboard**: Click 📋 to copy the AI response
- **Theme Toggle**: Switch between light and dark themes
- **Clear Results**: Click 🗑️ to clear the current response

### Context Menu (Right-Click)
- **Simplify Selected Text**: Right-click selected text for quick simplification
- **Summarize This Page**: Right-click anywhere on the page for summarization

## 🛠️ Technical Architecture

### File Structure
```
ai-web-simplifier/
├── manifest.json          # Extension configuration
├── popup.html            # Main UI interface
├── popup.js              # UI logic and API calls
├── content.js            # Content script for text extraction
├── background.js         # Background service worker
├── styles.css            # UI styling and themes
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md             # This file
```

### Key Components

#### `manifest.json`
- Declares extension metadata and permissions
- Configures popup, content scripts, and background worker
- Sets up host permissions for OpenAI API

#### `popup.js`
- Handles user interactions and UI state
- Manages API calls to OpenAI
- Implements text-to-speech functionality
- Manages settings persistence

#### `content.js`
- Injected into web pages to extract text
- Smart content detection for various websites
- Removes unwanted elements (ads, navigation, etc.)
- Optimized for popular sites (Medium, GitHub, Stack Overflow, etc.)

#### `background.js`
- Service worker for extension lifecycle
- Handles installation and updates
- Manages context menus and keyboard shortcuts
- Provides background error handling

## 🔧 Configuration

### API Key Management
- Your API key is stored securely in Chrome's sync storage
- Keys are encrypted and synced across your Chrome profile
- You can update the key anytime in the extension popup

### Customization Options
- **Language Level**: Adjust explanation complexity
- **Output Format**: Choose how results are presented
- **Theme**: Light or dark mode
- **Settings**: Automatically saved and restored

## 🎯 Use Cases

### For Students
- Simplify complex research papers
- Get quick summaries of academic articles
- Understand technical documentation

### For Professionals
- Summarize long reports and documents
- Simplify technical specifications
- Extract key points from lengthy content

### For General Users
- Get TL;DR versions of long articles
- Understand complex topics easily
- Improve reading accessibility

### For Developers
- Simplify technical documentation
- Understand complex code explanations
- Get quick summaries of programming articles

## 🔒 Security & Privacy

### Data Handling
- **No Data Storage**: Your API key is the only data stored locally
- **No Server Required**: All processing happens client-side
- **OpenAI API**: Direct communication with OpenAI's secure API
- **No Content Logging**: Web page content is not stored or logged

### API Key Security
- Stored in Chrome's encrypted sync storage
- Never transmitted to third parties
- Only used for OpenAI API calls
- You can revoke keys anytime from OpenAI dashboard

## 🚧 Troubleshooting

### Common Issues

**"Not enough text content found"**
- Try refreshing the page
- Ensure the page has loaded completely
- Some pages may have anti-scraping protection

**"API key error"**
- Verify your OpenAI API key is correct
- Check your OpenAI account has sufficient credits
- Ensure the key has proper permissions

**"Extension not working"**
- Reload the extension in `chrome://extensions/`
- Check Chrome's developer console for errors
- Ensure all files are present in the extension folder

### Debug Mode
1. Open Chrome DevTools
2. Go to the Console tab
3. Look for "ClarityAI-Chrome extension" messages
4. Check for any error messages

## 🚀 Future Enhancements

### Planned Features
- [ ] **PDF Support**: Summarize PDF documents
- [ ] **Translation**: Multi-language support
- [ ] **History**: Save and manage previous summaries
- [ ] **Custom Prompts**: User-defined AI instructions
- [ ] **Batch Processing**: Process multiple pages at once
- [ ] **Export Options**: Save summaries as files
- [ ] **Advanced Filtering**: More granular content extraction
- [ ] **Mobile Support**: PWA version for mobile devices

### Technical Improvements
- [ ] **Offline Mode**: Cache common responses
- [ ] **Performance Optimization**: Faster text extraction
- [ ] **Better Error Handling**: More user-friendly error messages
- [ ] **Accessibility**: Enhanced screen reader support
- [ ] **Analytics**: Usage statistics (optional)

## 🤝 Contributing

### Development Setup
1. Clone the repository
2. Install dependencies (if any)
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Code Style
- Follow existing code patterns
- Add comments for complex logic
- Test on multiple websites
- Ensure accessibility compliance

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenAI**: For providing the GPT API
- **Chrome Extensions Team**: For the excellent documentation
- **Community**: For feedback and suggestions

## 📞 Support

- **Issues**: Report bugs on GitHub
- **Feature Requests**: Open a GitHub issue
- **Questions**: Check the troubleshooting section above

---

**Made with ❤️ for better web reading experience** 