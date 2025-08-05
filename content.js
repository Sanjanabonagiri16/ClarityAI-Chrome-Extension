// Content script for ClarityAI-Chrome extension
// This script is injected into web pages to extract text content

(function() {
    'use strict';
    
    // Listen for messages from the popup
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
        if (request.action === 'extractText') {
            const extractedText = extractPageText();
            sendResponse({ text: extractedText });
        }
    });
    
    // Listen for context menu actions
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
        if (request.action === 'contextSummarizePage') {
            const text = window.extractPageText ? window.extractPageText() : document.body.textContent;
            localStorage.setItem('aiWebSimplifier_contextText', text);
            localStorage.setItem('aiWebSimplifier_contextMode', 'summarize');
            chrome.runtime.sendMessage({ action: 'openPopup' });
        } else if (request.action === 'contextSummarizeSelection') {
            localStorage.setItem('aiWebSimplifier_contextText', request.selection);
            localStorage.setItem('aiWebSimplifier_contextMode', 'summarize');
            chrome.runtime.sendMessage({ action: 'openPopup' });
        } else if (request.action === 'contextExplainPage') {
            const text = window.extractPageText ? window.extractPageText() : document.body.textContent;
            localStorage.setItem('aiWebSimplifier_contextText', text);
            localStorage.setItem('aiWebSimplifier_contextMode', 'explain');
            chrome.runtime.sendMessage({ action: 'openPopup' });
        } else if (request.action === 'contextExplainSelection') {
            localStorage.setItem('aiWebSimplifier_contextText', request.selection);
            localStorage.setItem('aiWebSimplifier_contextMode', 'explain');
            chrome.runtime.sendMessage({ action: 'openPopup' });
        }
    });
    
    // Main text extraction function
    function extractPageText() {
        // Remove unwanted elements
        const unwantedSelectors = [
            'script', 'style', 'nav', 'header', 'footer', 'aside',
            '.advertisement', '.ads', '.sidebar', '.navigation',
            '.menu', '.footer', '.header', '.social-share',
            '.comments', '.related-posts', '.recommendations'
        ];
        
        // Create a clone of the document body to avoid modifying the original
        const bodyClone = document.body.cloneNode(true);
        
        // Remove unwanted elements from the clone
        unwantedSelectors.forEach(selector => {
            const elements = bodyClone.querySelectorAll(selector);
            elements.forEach(el => el.remove());
        });
        
        // Priority selectors for main content
        const contentSelectors = [
            'main',
            'article',
            '.content',
            '.post-content',
            '.entry-content',
            '#content',
            '.main-content',
            '.article-content',
            '.post-body',
            '.story-content'
        ];
        
        let content = '';
        let contentElement = null;
        
        // Try to find the main content area
        for (const selector of contentSelectors) {
            contentElement = bodyClone.querySelector(selector);
            if (contentElement) {
                content = contentElement.textContent;
                break;
            }
        }
        
        // Fallback to body if no main content found
        if (!content || content.trim().length < 100) {
            content = bodyClone.textContent;
        }
        
        // Clean and process the text
        return cleanText(content);
    }
    
    // Text cleaning function
    function cleanText(text) {
        return text
            // Remove extra whitespace
            .replace(/\s+/g, ' ')
            // Remove extra newlines
            .replace(/\n+/g, '\n')
            // Remove leading/trailing whitespace
            .trim()
            // Limit to reasonable length (8000 chars for API)
            .substring(0, 8000);
    }
    
    // Alternative extraction method for specific sites
    function extractFromSpecificSites() {
        const url = window.location.hostname;
        
        // Custom extraction for popular sites
        const siteSpecificSelectors = {
            'medium.com': '.postArticle-content',
            'dev.to': '.article-body',
            'stackoverflow.com': '.post-text',
            'github.com': '.markdown-body',
            'wikipedia.org': '.mw-parser-output',
            'reddit.com': '.usertext-body',
            'news.ycombinator.com': '.comment-tree'
        };
        
        for (const [site, selector] of Object.entries(siteSpecificSelectors)) {
            if (url.includes(site)) {
                const element = document.querySelector(selector);
                if (element) {
                    return cleanText(element.textContent);
                }
            }
        }
        
        return null;
    }
    
    // Enhanced text extraction with better content detection
    function extractPageTextEnhanced() {
        // Try site-specific extraction first
        const siteSpecificText = extractFromSpecificSites();
        if (siteSpecificText) {
            return siteSpecificText;
        }
        
        // Use the general extraction method
        return extractPageText();
    }
    
    // Expose the extraction function globally for the popup to call
    window.extractPageText = extractPageTextEnhanced;
    
    // Log that content script is loaded (for debugging)
    console.log('ClarityAI-Chrome extension content script loaded');
    
})(); 