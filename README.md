# Generate Breakfast Brain

React + Node.js breakfast-themed application powered by Gemini AI for generating dynamic breakfast content including recipes, menus, stories, and cooking tips.


## ✨ Features

- **AI-Powered Content Generation**: Create breakfast recipes, menus, stories, and tips using LLMs
- **Structured Output**: Uses JSON Schema to ensure consistent, well-formatted content
- **Interactive Components**: Beautiful Tailwind-styled components with Radix UI primitives
- **Secure API Routes**: Server-side LLM integration with environment-based configuration
- **Multi-Provider Support**: Works with Gemini, and custom endpoints
- **Responsive Design**: Mobile-first design with warm breakfast-themed colors


## 🚀 Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Environment Variables**
   Create a `.env` file in folder (/server):
   ```env
   # Gemini (default)
    GOOGLE_API_KEY=your_anthropic_api_key
    GEMINI_MODEL=gemini-1.5-flash
    PORT=5000
   ```

3. **Start Development Application + Server**
   ```bash
   npx vite --port=4000

   nodemon index
   or
   node index
   ```

4. **Open Browser**
   Navigate to [http://localhost:4000](http://localhost:4000)

5. **Url Server**
   Server to [http://localhost:5000](http://localhost:5000)
   

## 📄 License

This project is licensed under the MIT License.