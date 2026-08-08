const pptxgen = require("pptxgenjs");

let pptx = new pptxgen();

pptx.layout = 'LAYOUT_16x9';

// Slide 1: Title Slide
let slide1 = pptx.addSlide();
slide1.background = { color: "0f172a" };
slide1.addText("WhatsApp Information Filter", { x: 1, y: 2, w: '80%', fontSize: 44, bold: true, color: "10b981", align: "center" });
slide1.addText("Solving the Information Overload Problem", { x: 1, y: 3, w: '80%', fontSize: 24, color: "f8fafc", align: "center" });
slide1.addText("By: Fahad Manir", { x: 1, y: 4, w: '80%', fontSize: 18, color: "94a3b8", align: "center" });

// Slide 2: The Problem
let slide2 = pptx.addSlide();
slide2.background = { color: "0f172a" };
slide2.addText("The Problem: Information Overload", { x: 0.5, y: 0.5, fontSize: 32, bold: true, color: "10b981" });
slide2.addText([
  { text: "• WhatsApp groups are overwhelmed with noise:\n", options: { fontSize: 20, color: "f8fafc", breakLine: true } },
  { text: "    - Endless memes and jokes\n", options: { fontSize: 18, color: "94a3b8", breakLine: true } },
  { text: "    - 'Good morning' messages\n", options: { fontSize: 18, color: "94a3b8", breakLine: true } },
  { text: "    - Casual, off-topic chats\n\n", options: { fontSize: 18, color: "94a3b8", breakLine: true } },
  { text: "• The Impact:\n", options: { fontSize: 20, color: "f8fafc", breakLine: true } },
  { text: "    Important announcements, deadlines, meeting links, and project updates get buried and forgotten.", options: { fontSize: 18, color: "ef4444" } }
], { x: 0.5, y: 1.5, w: '90%', h: '70%' });

// Slide 3: The Solution / Product Concept
let slide3 = pptx.addSlide();
slide3.background = { color: "0f172a" };
slide3.addText("The Solution: WhatsApp Information Filter", { x: 0.5, y: 0.5, fontSize: 32, bold: true, color: "10b981" });
slide3.addText([
  { text: "A web application designed to automatically identify and prioritize important information from chat exports.\n\n", options: { fontSize: 20, color: "f8fafc", breakLine: true } },
  { text: "How it works:\n", options: { fontSize: 20, bold: true, color: "3b82f6", breakLine: true } },
  { text: "1. Export your WhatsApp chat (without media).\n", options: { fontSize: 18, color: "94a3b8", breakLine: true } },
  { text: "2. Upload the .txt file or paste the text into the app.\n", options: { fontSize: 18, color: "94a3b8", breakLine: true } },
  { text: "3. The built-in AI instantly separates the signal from the noise.\n", options: { fontSize: 18, color: "94a3b8", breakLine: true } },
  { text: "4. View a clean dashboard of 'Important Updates' and a 'Chat Summary'.", options: { fontSize: 18, color: "94a3b8" } }
], { x: 0.5, y: 1.5, w: '90%', h: '70%' });

// Slide 4: Key Features
let slide4 = pptx.addSlide();
slide4.background = { color: "0f172a" };
slide4.addText("Key Features", { x: 0.5, y: 0.5, fontSize: 32, bold: true, color: "10b981" });
slide4.addText([
  { text: "• Instant Processing: ", options: { fontSize: 22, bold: true, color: "f8fafc" } },
  { text: "Runs entirely in the browser for maximum privacy and speed.\n\n", options: { fontSize: 20, color: "94a3b8", breakLine: true } },
  { text: "• AI Summary Generation: ", options: { fontSize: 22, bold: true, color: "f8fafc" } },
  { text: "Automatically creates a 5-6 line summary of what was discussed.\n\n", options: { fontSize: 20, color: "94a3b8", breakLine: true } },
  { text: "• Keyword Extraction: ", options: { fontSize: 22, bold: true, color: "f8fafc" } },
  { text: "Identifies assignments, meetings, links, and project repositories.\n\n", options: { fontSize: 20, color: "94a3b8", breakLine: true } },
  { text: "• Premium UI/UX: ", options: { fontSize: 22, bold: true, color: "f8fafc" } },
  { text: "Modern glassmorphism design with a dark mode aesthetic.", options: { fontSize: 20, color: "94a3b8" } }
], { x: 0.5, y: 1.5, w: '90%', h: '70%' });

// Slide 5: Technology Stack
let slide5 = pptx.addSlide();
slide5.background = { color: "0f172a" };
slide5.addText("Technology Stack", { x: 0.5, y: 0.5, fontSize: 32, bold: true, color: "10b981" });
slide5.addText([
  { text: "Built with modern web technologies:\n\n", options: { fontSize: 20, color: "f8fafc", breakLine: true } },
  { text: "• React & Vite: ", options: { fontSize: 22, bold: true, color: "3b82f6" } },
  { text: "For a blazing fast frontend and modular component architecture.\n\n", options: { fontSize: 20, color: "94a3b8", breakLine: true } },
  { text: "• Vanilla CSS: ", options: { fontSize: 22, bold: true, color: "3b82f6" } },
  { text: "Custom styling to achieve the glassmorphic, premium visual effect.\n\n", options: { fontSize: 20, color: "94a3b8", breakLine: true } },
  { text: "• JavaScript FileReader API: ", options: { fontSize: 22, bold: true, color: "3b82f6" } },
  { text: "To parse the uploaded text files purely on the client side without needing a backend server.", options: { fontSize: 20, color: "94a3b8" } }
], { x: 0.5, y: 1.5, w: '90%', h: '70%' });

// Slide 6: Live Demo
let slide6 = pptx.addSlide();
slide6.background = { color: "0f172a" };
slide6.addText("Live Demo", { x: 1, y: 2, w: '80%', fontSize: 44, bold: true, color: "10b981", align: "center" });
slide6.addText("Let's see the WhatsApp Information Filter in action.", { x: 1, y: 3, w: '80%', fontSize: 24, color: "f8fafc", align: "center" });

// Slide 7: Conclusion
let slide7 = pptx.addSlide();
slide7.background = { color: "0f172a" };
slide7.addText("Conclusion", { x: 0.5, y: 0.5, fontSize: 32, bold: true, color: "10b981" });
slide7.addText([
  { text: "The Information Overload problem is real, but solvable.\n\n", options: { fontSize: 24, bold: true, color: "f8fafc", breakLine: true } },
  { text: "By using smart parsing and filtering, we can save hours of scrolling and ensure that no student or professional ever misses a deadline or an important link again.\n\n", options: { fontSize: 22, color: "94a3b8", breakLine: true } },
  { text: "Questions?", options: { fontSize: 32, bold: true, color: "3b82f6" } }
], { x: 0.5, y: 2, w: '90%', h: '60%' });

pptx.writeFile({ fileName: "Presentation.pptx" }).then(fileName => {
    console.log(`Created file: ${fileName}`);
});
