/**
 * Mock AI parser for WhatsApp Chats
 * Identifies important information based on keywords and patterns
 */

// Keywords that indicate importance (mocking an AI)
const IMPORTANT_KEYWORDS = [
  'due', 'assignment', 'meeting', 'repo', 'project', 
  'important', 'announcement', 'shift', 'deadline',
  'exam', 'test', 'class cancelled', 'postponed',
  'zoom', 'meet.google', 'link', 'submit'
];

export const parseWhatsAppChat = (chatText) => {
  if (!chatText) return { important: [], ignoredCount: 0 };

  const lines = chatText.split('\n');
  const messages = [];
  
  // Basic regex to match standard WhatsApp export format:
  // "dd/mm/yy, hh:mm - Sender Name: Message content" or "[dd/mm/yy, hh:mm:ss] Sender Name: Message"
  const whatsappRegex1 = /^(\d{1,2}\/\d{1,2}\/\d{2,4}, \d{1,2}:\d{2}\s?(?:am|pm|AM|PM)?)\s*-\s*([^:]+):\s*(.*)$/;
  const whatsappRegex2 = /^\[(\d{1,2}\/\d{1,2}\/\d{2,4}, \d{1,2}:\d{2}:\d{2}(?:\s?[aApP][mM])?)\]\s*([^:]+):\s*(.*)$/;

  let currentMessage = null;

  lines.forEach(line => {
    line = line.trim();
    if (!line) return;

    let match = line.match(whatsappRegex1) || line.match(whatsappRegex2);

    if (match) {
      // New message line
      if (currentMessage) {
        messages.push(currentMessage);
      }
      currentMessage = {
        timestamp: match[1],
        sender: match[2],
        content: match[3]
      };
    } else {
      // Continuation of previous message (multiline)
      if (currentMessage) {
        currentMessage.content += '\n' + line;
      }
    }
  });

  // Push the last message
  if (currentMessage) {
    messages.push(currentMessage);
  }

  // If regex failed entirely (maybe a weird format), just parse by lines
  if (messages.length === 0) {
    lines.forEach(line => {
      if (line.trim() && !line.includes('<Media omitted>')) {
        messages.push({
          timestamp: 'Unknown',
          sender: 'Unknown',
          content: line
        });
      }
    });
  }

  // Filter messages using the mock AI heuristic
  const important = [];
  let ignoredCount = 0;

  messages.forEach(msg => {
    const textLower = msg.content.toLowerCase();
    
    // Skip system messages like "Messages and calls are end-to-end encrypted"
    if (textLower.includes('end-to-end encrypted') || msg.content === '<Media omitted>') {
      ignoredCount++;
      return;
    }

    const isImportant = IMPORTANT_KEYWORDS.some(keyword => textLower.includes(keyword)) ||
                        textLower.includes('http://') || 
                        textLower.includes('https://'); // Links are often important

    if (isImportant) {
      important.push(msg);
    } else {
      ignoredCount++;
    }
  });

  // Generate a mock summary of the chat
  let summary = "The group mostly engaged in casual chat and everyday updates.";
  if (important.length > 0) {
    const foundKeywords = new Set();
    important.forEach(msg => {
      IMPORTANT_KEYWORDS.forEach(kw => {
        if (msg.content.toLowerCase().includes(kw)) {
          foundKeywords.add(kw);
        }
      });
    });
    
    const kwArray = Array.from(foundKeywords).slice(0, 3);
    const keywordsText = kwArray.length > 0 ? kwArray.join(", ") : "various updates";

    summary = `This chat contains significant discussions concerning project items, specifically mentioning ${keywordsText}. `;
    if (important.some(m => m.content.toLowerCase().includes('http'))) {
      summary += "Several important links and resources were shared among the group. ";
    }
    summary += `A total of ${important.length} key updates were highlighted, cutting through ${ignoredCount} non-essential messages. `;
    summary += "Please make sure to review the detailed updates below.";
  }

  return {
    important,
    ignoredCount,
    summary
  };
};
