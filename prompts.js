export const PROMPTS = {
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