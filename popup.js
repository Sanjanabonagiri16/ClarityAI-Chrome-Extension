// PROMPTS object (moved from prompts.js to avoid module issues)
const PROMPTS = {
  summarize: [
    { label: "Summarize in bullet points", prompt: "Summarize this content in bullet points:\n\n" },
    { label: "TL;DR", prompt: "Give a TL;DR of this article:\n\n" },
    { label: "5 Key Sentences", prompt: "Summarize the key takeaways in 5 concise sentences:\n\n" },
    { label: "Most Important Facts", prompt: "What are the most important facts from this page?\n\n" },
    { label: "Pros and Cons", prompt: "Summarize the pros and cons presented in this article:\n\n" },
    { label: "Intro, Points, Conclusion", prompt: "Create a summary with a short introduction, key points, and conclusion:\n\n" },
    { label: "Headline Summary", prompt: "Provide a headline summary of this content:\n\n" },
    { label: "Main Argument & Evidence", prompt: "Extract the main argument and supporting evidence:\n\n" },
    { label: "Executive Summary", prompt: "Turn this page into a short executive summary:\n\n" },
    { label: "News-style Summary", prompt: "Generate a news-style summary for this content:\n\n" }
  ],
  explain: [
    { label: "Explain for a 10-year-old", prompt: "Explain this in simple terms for a 10-year-old:\n\n" },
    { label: "Rephrase for non-technical", prompt: "Rephrase this content for someone without technical knowledge:\n\n" },
    { label: "Break down simply", prompt: "Break down this content into easy-to-understand language:\n\n" },
    { label: "Use a metaphor or analogy", prompt: "Explain the key concept here using a metaphor or analogy:\n\n" },
    { label: "Beginner-friendly explanation", prompt: "Convert this into a beginner-friendly explanation:\n\n" },
    { label: "Remove jargon", prompt: "Remove jargon and explain this clearly:\n\n" },
    { label: "Teach as to a student", prompt: "Teach this topic as if you're talking to a student:\n\n" },
    { label: "For non-native speaker", prompt: "Explain this in a way a non-native speaker could understand:\n\n" },
    { label: "Short sentences, simple words", prompt: "Rewrite this with short sentences and simple words:\n\n" },
    { label: "Summarize and explain simply", prompt: "Summarize and then explain each point in beginner terms:\n\n" }
  ],
  education: [
    { label: "Quiz (Q&A)", prompt: "Turn this content into a quiz with questions and answers:\n\n" },
    { label: "Flashcards", prompt: "Generate flashcards based on this article:\n\n" },
    { label: "Study Guide", prompt: "Create a study guide from this content:\n\n" },
    { label: "Extract Definitions", prompt: "Extract definitions of all key terms in this text:\n\n" },
    { label: "Cause and Effect", prompt: "What are the cause-and-effect relationships here?\n\n" },
    { label: "Multiple Choice Questions", prompt: "Create 5 multiple-choice questions based on this page:\n\n" },
    { label: "Step-by-step Tutorial", prompt: "Convert this page into a step-by-step tutorial:\n\n" },
    { label: "Learning Outcomes", prompt: "What are the key learning outcomes of this content?\n\n" },
    { label: "FAQs", prompt: "Generate a list of FAQs based on this content:\n\n" },
    { label: "Teaching Summary", prompt: "Create a summary that can be used for teaching:\n\n" }
  ],
  productivity: [
    { label: "Extract Action Items", prompt: "Extract action items from this content:\n\n" },
    { label: "Highlight Tasks & Deadlines", prompt: "Highlight tasks and deadlines mentioned on this page:\n\n" },
    { label: "Meeting Notes Format", prompt: "Convert this page into meeting notes format:\n\n" },
    { label: "Top 3 Insights", prompt: "What are the top 3 insights from this page?\n\n" },
    { label: "To-Do List", prompt: "Generate a to-do list from this article:\n\n" },
    { label: "Important Dates/Timelines", prompt: "List important dates or timelines mentioned:\n\n" },
    { label: "Notion-friendly Note", prompt: "Turn this into a Notion-friendly note:\n\n" },
    { label: "Decision-related Content", prompt: "Extract anything decision-related from this page:\n\n" },
    { label: "Benefits & Risks", prompt: "Highlight all the benefits and risks discussed:\n\n" },
    { label: "Mind Map Outline", prompt: "Turn this article into a mind map outline:\n\n" }
  ],
  language: [
    { label: "Translate to Hindi", prompt: "Translate this page into simple Hindi:\n\n" },
    { label: "Professional Tone", prompt: "Rewrite this in professional tone:\n\n" },
    { label: "Informal Blog Style", prompt: "Convert this into an informal blog style:\n\n" },
    { label: "Localize for Indian Audience", prompt: "Localize this content for Indian audience:\n\n" },
    { label: "Formal Email Newsletter", prompt: "Rewrite this for a formal email newsletter:\n\n" }
  ],
  coding: [
    { label: "Explain Code Simply", prompt: "Explain the code snippets in this page in simple terms:\n\n" },
    { label: "Extract Technical Terms", prompt: "Extract all technical terms and define them:\n\n" },
    { label: "Summarize API Docs", prompt: "Summarize API documentation for developers:\n\n" },
    { label: "Explain Programming Concept", prompt: "What does this programming concept mean?\n\n" },
    { label: "Onboarding Documentation", prompt: "Rewrite this page as developer onboarding documentation:\n\n" }
  ]
};

// DOM Elements
const apiKeyInput = document.getElementById('apiKey');
const saveApiKeyBtn = document.getElementById('saveApiKey');
const extractBtn = document.getElementById('extractBtn');
const statusDiv = document.getElementById('status');
const resultDiv = document.getElementById('result');
const copyBtn = document.getElementById('copyBtn');
const speakBtn = document.getElementById('speakBtn');
const clearBtn = document.getElementById('clearBtn');
const themeToggle = document.getElementById('themeToggle');
const promptCategory = document.getElementById('promptCategory');
const promptOption = document.getElementById('promptOption');
const promptSearch = document.getElementById('promptSearch');
const customPrompt = document.getElementById('customPrompt');
const saveCustomPromptBtn = document.getElementById('saveCustomPrompt');
const deleteCustomPromptBtn = document.getElementById('deleteCustomPrompt');
const downloadBtn = document.getElementById('downloadBtn');
const toggleFormatBtn = document.getElementById('toggleFormatBtn');
const languageSelect = document.getElementById('languageSelect');
const exportPdfBtn = document.getElementById('exportPdfBtn');
const shareBtn = document.getElementById('shareBtn');
const docxBtn = document.getElementById('exportDocxBtn');
const customLanguageInput = document.getElementById('customLanguageInput');
let customPrompts = [];

let currentTheme = 'light';
let speechSynthesis = window.speechSynthesis;
let filteredPrompts = [];
let lastCategory = '';
let isPlainTextView = false;
let lastAIResponseRaw = '';

// Tab navigation
const tabMain = document.getElementById('tabMain');
const tabHistory = document.getElementById('tabHistory');
const mainSection = document.getElementById('mainSection');
const historySection = document.getElementById('historySection');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

function switchTab(tab) {
    if (tab === 'main') {
        tabMain.classList.add('active');
        tabHistory.classList.remove('active');
        mainSection.style.display = '';
        historySection.style.display = 'none';
    } else {
        tabMain.classList.remove('active');
        tabHistory.classList.add('active');
        mainSection.style.display = 'none';
        historySection.style.display = '';
        renderHistory();
    }
}
tabMain.addEventListener('click', () => switchTab('main'));
tabHistory.addEventListener('click', () => switchTab('history'));

// History logic
function saveToHistory(input, response, promptType) {
    const lang = languageSelect?.value || 'en';
    const langName = languageSelect?.options[languageSelect.selectedIndex]?.text || 'English';
    const history = JSON.parse(localStorage.getItem('aiWebSimplifier_history') || '[]');
    history.unshift({
        input,
        response,
        promptType,
        lang,
        langName,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('aiWebSimplifier_history', JSON.stringify(history.slice(0, 50)));
}
function renderHistory() {
    const history = JSON.parse(localStorage.getItem('aiWebSimplifier_history') || '[]');
    historyList.innerHTML = '';
    if (history.length === 0) {
        historyList.innerHTML = '<li style="text-align:center;color:var(--text-muted);">No history yet.</li>';
        return;
    }
    for (const item of history) {
        const li = document.createElement('li');
        li.innerHTML = `<div class="history-meta">${new Date(item.timestamp).toLocaleString()} | ${item.promptType || ''} | ${item.langName || ''}</div>
            <div class="history-input">${escapeHtml(item.input)}</div>
            <div class="history-response">${escapeHtml(item.response)}</div>`;
        historyList.appendChild(li);
    }
}
clearHistoryBtn.addEventListener('click', () => {
    localStorage.removeItem('aiWebSimplifier_history');
    renderHistory();
});
// Save to history after successful AI response
const origHandleExtractAndProcess = handleExtractAndProcess;
window.handleExtractAndProcess = async function() {
    await origHandleExtractAndProcess.apply(this, arguments);
    // Save to history if there is a result
    const input = window._aiWebSimplifier_contextText || '';
    const response = lastAIResponseRaw || '';
    const promptType = promptCategory?.value + ' - ' + (promptOption?.options[promptOption.selectedIndex]?.text || '');
    if (response && input) {
        saveToHistory(input, response, promptType);
    }
};

function prefillFromContextMenu() {
    const contextText = localStorage.getItem('aiWebSimplifier_contextText');
    const contextMode = localStorage.getItem('aiWebSimplifier_contextMode');
    if (contextText) {
        customPrompt.value = '';
        // Set the prompt category and type
        if (contextMode === 'summarize') {
            promptCategory.value = 'summarize';
            populatePromptOptions();
            promptOption.value = 0;
        } else if (contextMode === 'explain') {
            promptCategory.value = 'explain';
            populatePromptOptions();
            promptOption.value = 0;
        }
        // Store the context text for use in handleExtractAndProcess
        window._aiWebSimplifier_contextText = contextText;
        // Optionally, auto-focus the Extract button
        extractBtn.focus();
        // Clear the context keys
        localStorage.removeItem('aiWebSimplifier_contextText');
        localStorage.removeItem('aiWebSimplifier_contextMode');
    } else {
        window._aiWebSimplifier_contextText = null;
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    loadCustomPrompts(() => {
        setupEventListeners();
        updateThemeButton();
        populatePromptCategories();
        prefillFromContextMenu();
    });
});

function populatePromptCategories() {
    promptCategory.innerHTML = '';
    Object.keys(PROMPTS).forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category.charAt(0).toUpperCase() + category.slice(1);
        promptCategory.appendChild(option);
    });
    promptCategory.value = 'summarize';
    populatePromptOptions();
}

function populatePromptOptions() {
    const category = promptCategory.value;
    const search = promptSearch.value.trim().toLowerCase();
    promptOption.innerHTML = '';
    let prompts = PROMPTS[category];
    if (search) {
        filteredPrompts = prompts.filter(item => item.label.toLowerCase().includes(search));
    } else {
        filteredPrompts = prompts;
    }
    lastCategory = category;
    filteredPrompts.forEach((item, idx) => {
        const option = document.createElement('option');
        option.value = idx;
        option.textContent = item.label;
        promptOption.appendChild(option);
    });
    updateDeleteCustomPromptBtn();
}

function loadCustomPrompts(callback) {
    chrome.storage.sync.get(['customPrompts'], (result) => {
        customPrompts = result.customPrompts || [];
        PROMPTS.custom = customPrompts.map((prompt, idx) => ({ label: prompt.label, prompt: prompt.text }));
        if (typeof callback === 'function') callback();
    });
}

function saveCustomPrompt() {
    const text = customPrompt.value.trim();
    if (!text) {
        showStatus('Custom prompt is empty.', 'error');
        return;
    }
    const label = prompt('Enter a name for this custom prompt:', text.substring(0, 30) + (text.length > 30 ? '...' : ''));
    if (!label) return;
    // Prevent duplicates
    if (customPrompts.some(p => p.label === label)) {
        showStatus('A custom prompt with this name already exists.', 'error');
        return;
    }
    customPrompts.push({ label, text });
    chrome.storage.sync.set({ customPrompts }, () => {
        showStatus('Custom prompt saved!', 'success');
        loadCustomPrompts(() => {
            populatePromptCategories();
            promptCategory.value = 'custom';
            populatePromptOptions();
            promptOption.value = customPrompts.length - 1;
        });
    });
}

function updateDeleteCustomPromptBtn() {
    // Show only if 'custom' category and a prompt is selected
    if (promptCategory.value === 'custom' && customPrompts.length > 0 && promptOption.value !== null) {
        deleteCustomPromptBtn.style.display = '';
    } else {
        deleteCustomPromptBtn.style.display = 'none';
    }
}

function deleteCustomPrompt() {
    if (promptCategory.value !== 'custom' || customPrompts.length === 0) return;
    const idx = parseInt(promptOption.value, 10);
    if (isNaN(idx) || idx < 0 || idx >= customPrompts.length) return;
    if (!confirm(`Delete custom prompt: "${customPrompts[idx].label}"?`)) return;
    customPrompts.splice(idx, 1);
    chrome.storage.sync.set({ customPrompts }, () => {
        showStatus('Custom prompt deleted.', 'success');
        loadCustomPrompts(() => {
            populatePromptCategories();
            promptCategory.value = 'custom';
            populatePromptOptions();
            promptOption.value = 0;
            updateDeleteCustomPromptBtn();
        });
    });
}

function setupEventListeners() {
    saveApiKeyBtn.addEventListener('click', saveApiKey);
    extractBtn.addEventListener('click', handleExtractAndProcess);
    copyBtn.addEventListener('click', copyResult);
    speakBtn.addEventListener('click', speakResult);
    clearBtn.addEventListener('click', clearResult);
    themeToggle.addEventListener('click', toggleTheme);
    promptCategory.addEventListener('change', () => {
        promptSearch.value = '';
        populatePromptOptions();
        updateDeleteCustomPromptBtn();
    });
    promptSearch.addEventListener('input', populatePromptOptions);
    saveCustomPromptBtn.addEventListener('click', saveCustomPrompt);
    deleteCustomPromptBtn.addEventListener('click', deleteCustomPrompt);
    promptOption.addEventListener('change', updateDeleteCustomPromptBtn);
    downloadBtn.addEventListener('click', downloadResult);
    toggleFormatBtn.addEventListener('click', toggleResultFormat);
    // Language selector logic
    if (languageSelect) {
        // Load saved language
        const savedLang = localStorage.getItem('aiWebSimplifier_language') || 'en';
        languageSelect.value = savedLang;
        languageSelect.addEventListener('change', () => {
            localStorage.setItem('aiWebSimplifier_language', languageSelect.value);
        });
    }
    // Auto-detect page language
    if (chrome && chrome.tabs && chrome.tabs.detectLanguage) {
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            if (tabs[0] && tabs[0].id) {
                chrome.tabs.detectLanguage(tabs[0].id, function(langCode) {
                    if (langCode && langCode.length === 2) {
                        // Try to match dropdown
                        const option = Array.from(languageSelect.options).find(opt => opt.value === langCode);
                        if (option) {
                            languageSelect.value = langCode;
                            localStorage.setItem('aiWebSimplifier_language', langCode);
                        } else {
                            // If not in dropdown, suggest in custom input
                            customLanguageInput.value = '';
                            customLanguageInput.placeholder = `Type any language... (suggested: ${langCode})`;
                        }
                    }
                });
            }
        });
    }
    // Save custom language
    if (customLanguageInput) {
        customLanguageInput.value = localStorage.getItem('aiWebSimplifier_customLanguage') || '';
        customLanguageInput.addEventListener('input', () => {
            localStorage.setItem('aiWebSimplifier_customLanguage', customLanguageInput.value);
        });
    }
    // Update generatePrompt to use custom language if provided
    const origGeneratePrompt2 = window.generatePrompt || generatePrompt;
    window.generatePrompt = function(text) {
        let lang = customLanguageInput?.value.trim();
        if (!lang) {
            lang = languageSelect?.options[languageSelect.selectedIndex]?.text || 'English';
        }
        let prompt = origGeneratePrompt2(text);
        if (lang && lang.toLowerCase() !== 'english') {
            prompt = `Respond in ${lang}:\n` + prompt;
        }
        return prompt;
    };
    // Export as PDF
    if (exportPdfBtn) {
        exportPdfBtn.addEventListener('click', async () => {
            const text = resultDiv.textContent;
            if (!text) {
                showStatus('Nothing to export.', 'error');
                return;
            }
            // Enhanced PDF export using jsPDF + html2canvas if available
            if (window.jspdf || window.jsPDF) {
                const jsPDF = window.jspdf || window.jsPDF;
                if (window.html2canvas) {
                    // Render the resultDiv as an image and add to PDF
                    await window.html2canvas(resultDiv).then(canvas => {
                        const imgData = canvas.toDataURL('image/png');
                        const pdf = new jsPDF({ unit: 'pt', format: 'a4' });
                        const pageWidth = pdf.internal.pageSize.getWidth();
                        const pageHeight = pdf.internal.pageSize.getHeight();
                        // Fit image to page width
                        const imgWidth = pageWidth - 40;
                        const imgHeight = canvas.height * imgWidth / canvas.width;
                        pdf.addImage(imgData, 'PNG', 20, 20, imgWidth, imgHeight);
                        pdf.save('ai-result.pdf');
                    });
                } else {
                    // Fallback: just add text
                    const doc = new jsPDF();
                    doc.text(text, 10, 10);
                    doc.save('ai-result.pdf');
                }
            } else {
                // Fallback: export as .txt with .pdf extension
                const blob = new Blob([text], { type: 'application/pdf' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'ai-result.pdf';
                document.body.appendChild(a);
                a.click();
                setTimeout(() => {
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                }, 100);
            }
            showStatus('Exported as PDF!', 'success');
        });
    }
    // Add Word export button logic
    if (docxBtn) {
        docxBtn.addEventListener('click', () => {
            const text = resultDiv.textContent;
            if (!text) {
                showStatus('Nothing to export.', 'error');
                return;
            }
            // Simple .docx export (Word-compatible)
            const header = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"></head><body><h2>ClarityAI-Chrome extension Result</h2><pre>';
            const footer = '</pre></body></html>';
            const sourceHTML = header + text.replace(/</g, '&lt;').replace(/>/g, '&gt;') + footer;
            const blob = new Blob([sourceHTML], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'ai-result.docx';
            document.body.appendChild(a);
            a.click();
            setTimeout(() => {
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            }, 100);
            showStatus('Exported as Word document!', 'success');
        });
    }
    // Share result
    if (shareBtn) {
        shareBtn.addEventListener('click', () => {
            const text = resultDiv.textContent;
            if (!text) {
                showStatus('Nothing to share.', 'error');
                return;
            }
            if (navigator.share) {
                navigator.share({
                    title: 'ClarityAI-Chrome extension Result',
                    text
                }).then(() => {
                    showStatus('Shared!', 'success');
                }).catch(() => {
                    showStatus('Share cancelled.', 'error');
                });
            } else {
                // Fallback: open mail client
                const mailto = `mailto:?subject=ClarityAI-Chrome extension Result&body=${encodeURIComponent(text)}`;
                window.open(mailto, '_blank');
                showStatus('Opened mail client.', 'success');
            }
        });
    }
}

function loadSettings() {
    chrome.storage.sync.get(['apiKey', 'theme'], (result) => {
        if (result.apiKey) {
            apiKeyInput.value = result.apiKey;
        }
        if (result.theme) {
            currentTheme = result.theme;
            document.documentElement.setAttribute('data-theme', currentTheme);
        }
    });
}

function saveApiKey() {
    const apiKey = apiKeyInput.value.trim();
    if (!apiKey) {
        showStatus('Please enter an API key', 'error');
        return;
    }
    chrome.storage.sync.set({ apiKey }, () => {
        showStatus('API key saved successfully!', 'success');
        setTimeout(() => hideStatus(), 3000);
    });
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeButton();
    chrome.storage.sync.set({ theme: currentTheme });
}

function updateThemeButton() {
    themeToggle.textContent = currentTheme === 'light' ? '🌙' : '☀️';
}

async function handleExtractAndProcess() {
    const apiKey = apiKeyInput.value.trim();
    if (!apiKey) {
        showStatus('Please enter your OpenAI API key first', 'error');
        return;
    }
    let pageText = null;
    if (window._aiWebSimplifier_contextText) {
        pageText = window._aiWebSimplifier_contextText;
        window._aiWebSimplifier_contextText = null;
    } else {
        showStatus('Extracting content from page...', 'loading');
        extractBtn.disabled = true;
        try {
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            const [{ result: pageText }] = await chrome.scripting.executeScript({
                target: { tabId: tab.id },
                function: extractPageText
            });
        } catch (error) {
            console.error('Error:', error);
            let msg = 'An error occurred.';
            if (error && error.message) {
                msg = error.message;
            } else if (typeof error === 'string') {
                msg = error;
            }
            if (error && error.stack) {
                msg += '\n' + error.stack.split('\n')[0];
            }
            showStatus(`Error: ${msg}`, 'error');
        } finally {
            extractBtn.disabled = false;
            setTimeout(() => hideStatus(), 3000);
        }
    }
    if (!pageText || pageText.trim().length < 50) {
        showStatus('Not enough text content found on this page', 'error');
        return;
    }
    showStatus('Processing with AI...', 'loading');
    extractBtn.disabled = true;
    try {
        const aiResponse = await processWithAI(pageText, apiKey);
        resultDiv.innerHTML = formatResponse(aiResponse);
        resultDiv.focus();
        lastAIResponseRaw = aiResponse;
        showStatus('Processing complete!', 'success');
    } catch (error) {
        console.error('Error:', error);
        let msg = 'An error occurred.';
        if (error && error.message) {
            msg = error.message;
        } else if (typeof error === 'string') {
            msg = error;
        }
        if (error && error.stack) {
            msg += '\n' + error.stack.split('\n')[0];
        }
        showStatus(`Error: ${msg}`, 'error');
    } finally {
        extractBtn.disabled = false;
        setTimeout(() => hideStatus(), 3000);
    }
}

function extractPageText() {
    const scripts = document.querySelectorAll('script, style, nav, header, footer, aside');
    scripts.forEach(el => el.remove());
    const selectors = [
        'main',
        'article',
        '.content',
        '.post-content',
        '.entry-content',
        '#content',
        '.main-content'
    ];
    let content = '';
    for (const selector of selectors) {
        const element = document.querySelector(selector);
        if (element) {
            content = element.textContent;
            break;
        }
    }
    if (!content) {
        content = document.body.textContent;
    }
    return content
        .replace(/\s+/g, ' ')
        .replace(/\n+/g, '\n')
        .trim()
        .substring(0, 8000);
}

async function processWithAI(text, apiKey) {
    const prompt = generatePrompt(text);
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
                {
                    role: 'system',
                    content: 'You are a helpful assistant that simplifies and summarizes content in a clear, accessible way.'
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            max_tokens: 1000,
            temperature: 0.7
        })
    });
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Failed to process with AI');
    }
    const data = await response.json();
    return data.choices[0].message.content;
}

function generatePrompt(text) {
    const custom = customPrompt.value.trim();
    if (custom) {
        return custom + '\n\n' + text;
    }
    const idx = promptOption.value;
    return filteredPrompts[idx]?.prompt + text;
}

function formatResponse(response) {
    lastAIResponseRaw = response;
    if (isPlainTextView) {
        // Escape HTML and show as plain text
        return `<pre style="white-space:pre-wrap;">${escapeHtml(response)}</pre>`;
    }
    // Formatted view (HTML)
    return response
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\n/g, '<br>')
        .replace(/^[-*]\s+/gm, '• ')
        .replace(/^\d+\.\s+/gm, (match) => `<span class="numbered">${match}</span>`);
}

function toggleResultFormat() {
    isPlainTextView = !isPlainTextView;
    // Re-render the last AI response
    if (lastAIResponseRaw) {
        resultDiv.innerHTML = formatResponse(lastAIResponseRaw);
    }
    toggleFormatBtn.textContent = isPlainTextView ? 'Formatted View' : 'Plain Text View';
}

function escapeHtml(text) {
    return text.replace(/[&<>"']/g, function (c) {
        return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
}

function copyResult() {
    const text = resultDiv.textContent;
    if (text) {
        navigator.clipboard.writeText(text).then(() => {
            showStatus('Copied to clipboard!', 'success');
            setTimeout(() => hideStatus(), 2000);
        });
    }
}

function speakResult() {
    const text = resultDiv.textContent;
    if (text && speechSynthesis) {
        speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.pitch = 1;
        speechSynthesis.speak(utterance);
        showStatus('Speaking...', 'loading');
        utterance.onend = () => {
            showStatus('Speech complete!', 'success');
            setTimeout(() => hideStatus(), 2000);
        };
    }
}

function clearResult() {
    resultDiv.innerHTML = '';
    hideStatus();
}

function showStatus(message, type) {
    statusDiv.style.opacity = 0;
    setTimeout(() => {
        if (type === 'loading') {
            statusDiv.innerHTML = message + '<span class="spinner"></span>';
        } else {
            statusDiv.textContent = message;
        }
        statusDiv.className = `status ${type}`;
        statusDiv.style.opacity = 1;
    }, 100);
}

function hideStatus() {
    statusDiv.textContent = '';
    statusDiv.className = 'status';
    statusDiv.style.opacity = 1;
}

function downloadResult() {
    const text = resultDiv.textContent;
    if (!text) {
        showStatus('Nothing to download.', 'error');
        return;
    }
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ai-result.txt';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }, 100);
} 