# 🧸 ELI5 Generator — AI Text Simplifier

A simple and powerful web app that converts complex text into easy-to-understand language using AI.

---

## 🚀 Overview

The **ELI5 Generator** helps users quickly understand difficult content by simplifying it into clear, readable formats.

Whether it's technical documentation, articles, or everyday text, this tool makes information more accessible.

---

## ✨ Features

* 🔹 **ELI5 Mode (Explain Like I’m 5)**
  Simplifies text using very basic language and real-life analogies.

* 🔹 **Normal Mode**
  Converts complex sentences into clear and professional language.

* 🔹 **Summary Mode**
  Generates short and concise summaries (1–2 lines).

* 🔹 **AI-Powered Responses**
  Uses Groq (LLaMA 3.3 70B) for fast and intelligent text simplification.

* 🔹 **Instant Processing**
  Get results in seconds.

* 🔹 **Clean UI**
  Simple and user-friendly interface.

---

## 🧠 How It Works

1. User enters any complex text.
2. User selects a mode (ELI5 / Normal / Summary).
3. The app sends the text to an AI API.
4. AI processes the text based on instructions.
5. Simplified output is returned and displayed.

---

## ⚙️ Tech Stack

* **Frontend:** Next.js (Page Router), React
* **Styling:** CSS Modules
* **Backend:** Next.js API Routes
* **AI Integration:** Groq API (LLaMA 3.3 70B)

---

## 📂 Project Structure

```
root/
│
├── pages/
│   ├── index.js              # Main UI page
│   └── api/
│       └── simplify.js       # API route (AI integration)
│
├── src/
│   └── components/           # Reusable UI components
│
├── styles/
│   └── Home.module.css       # Styling
│
└── .env.local                # API keys
```

---

## 🔑 Environment Setup

Create a `.env.local` file in the root directory:

```
GROQ_API_KEY=your_api_key_here
```

> Get your API key from: https://console.groq.com/

---

## ▶️ Getting Started

1. Clone the repository:

   ```
   git clone https://github.com/your-username/eli5-generator.git
   ```

2. Install dependencies:

   ```
   npm install
   ```

3. Add your API key in `.env.local`

4. Run the development server:

   ```
   npm run dev
   ```

5. Open in browser:

   ```
   http://localhost:3000
   ```

---

## 🧪 Example

### Input:

```
Microservices architecture enables scalability across distributed systems.
```

### Output (ELI5 Mode):

```
Think of it like building with Lego blocks. Each block works on its own, so you can change or grow parts easily.
```

---

## 🎯 Use Cases

* Understanding technical concepts
* Simplifying documentation
* Quick summaries of long content
* Learning and teaching

---

## ⚠️ Limitations

* Output quality depends on AI response
* Requires internet connection
* API usage may have rate limits

---

## 🚀 Future Improvements

* Chat history support
* Copy/share feature
* Streaming responses (typing effect)
* Multi-language support

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork the repo and submit a PR.

---

## 📜 License

This project is open-source and available under the MIT License.

---

## 💡 Author

Built with ❤️ to make knowledge simple and accessible for everyone.
