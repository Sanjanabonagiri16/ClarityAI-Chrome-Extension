// Background service worker for ClarityAI-Chrome extension
// Handles extension installation, updates, and background tasks

// Extension installation
chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason === 'install') {
        console.log('ClarityAI-Chrome extension installed');
        
        // Set default settings
        chrome.storage.sync.set({
            theme: 'light',
            languageLevel: '10',
            outputFormat: 'paragraph'
        });
        
        // Removed auto-open tab to avoid 404 error
    } else if (details.reason === 'update') {
        console.log('ClarityAI-Chrome extension updated');
    }
});

// Handle extension icon click (if needed)
chrome.action.onClicked.addListener((tab) => {
    // This is handled by the popup, but we can add additional functionality here
    console.log('Extension icon clicked on tab:', tab.id);
});

// Listen for messages from content scripts or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log('Background received message:', request);
    
    switch (request.action) {
        case 'getTabInfo':
            // Get information about the current tab
            chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                if (tabs[0]) {
                    sendResponse({
                        url: tabs[0].url,
                        title: tabs[0].title,
                        id: tabs[0].id
                    });
                }
            });
            return true; // Keep message channel open for async response
            
        case 'logError':
            // Log errors for debugging
            console.error('Extension error:', request.error);
            break;
            
        case 'checkApiKey':
            // Check if API key is stored
            chrome.storage.sync.get(['apiKey'], (result) => {
                sendResponse({ hasApiKey: !!result.apiKey });
            });
            return true;
            
        default:
            console.log('Unknown action:', request.action);
    }
});

// Handle storage changes
chrome.storage.onChanged.addListener((changes, namespace) => {
    console.log('Storage changed:', changes, 'in namespace:', namespace);
    
    // You can add specific handling for different storage changes here
    if (changes.apiKey) {
        console.log('API key updated');
    }
    
    if (changes.theme) {
        console.log('Theme changed to:', changes.theme.newValue);
    }
});

// Optional: Add context menu for right-click functionality
chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: 'simplifySelection',
        title: 'Simplify Selected Text',
        contexts: ['selection']
    });
    
    chrome.contextMenus.create({
        id: 'summarizePage',
        title: 'Summarize This Page',
        contexts: ['page']
    });
    chrome.contextMenus.create({
        id: 'summarizeSelection',
        title: 'Summarize Selection',
        contexts: ['selection']
    });
    chrome.contextMenus.create({
        id: 'explainPage',
        title: 'Explain Simply (Page)',
        contexts: ['page']
    });
    chrome.contextMenus.create({
        id: 'explainSelection',
        title: 'Explain Simply (Selection)',
        contexts: ['selection']
    });
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
    switch (info.menuItemId) {
        case 'simplifySelection':
            // Handle selected text simplification
            if (info.selectionText) {
                console.log('Selected text for simplification:', info.selectionText.substring(0, 100) + '...');
                // You could open the popup with pre-filled text here
            }
            break;
            
        case 'summarizePage':
            // Handle page summarization
            console.log('Summarize page requested for:', tab.url);
            // You could trigger the popup here
            break;
        case 'summarizeSelection':
            chrome.tabs.sendMessage(tab.id, { action: 'contextSummarizeSelection', selection: info.selectionText });
            break;
        case 'explainPage':
            chrome.tabs.sendMessage(tab.id, { action: 'contextExplainPage' });
            break;
        case 'explainSelection':
            chrome.tabs.sendMessage(tab.id, { action: 'contextExplainSelection', selection: info.selectionText });
            break;
    }
});

// Add context menu on install
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "ai-process-selection",
    title: "Process with AI",
    contexts: ["selection"]
  });
});

// Handle context menu click
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "ai-process-selection" && info.selectionText) {
    chrome.tabs.sendMessage(tab.id, {
      action: "contextSummarizeSelection",
      selection: info.selectionText
    });
  }
});

// Optional: Add keyboard shortcuts
if (chrome.commands && chrome.commands.onCommand) {
    chrome.commands.onCommand.addListener((command) => {
        console.log('Command received:', command);
        switch (command) {
            case 'simplify-page':
                // Trigger page simplification
                chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                    if (tabs[0]) {
                        // You could send a message to the popup or content script here
                        console.log('Simplify page command triggered');
                    }
                });
                break;
        }
    });
}

// Error handling
chrome.runtime.onSuspend.addListener(() => {
    console.log('Extension is being suspended');
});

// Optional: Add periodic tasks or cleanup
setInterval(() => {
    // Clean up any temporary data or perform maintenance tasks
    console.log('Background maintenance check');
}, 60000); // Run every minute 