# German Vocabulary Processor

A modern, AI-powered web application for processing German vocabulary.

## 🚀 Features

*   **AI Analysis**: Uses OpenRouter (LLM) to generate translations, grammar details, and example sentences.
*   **Batch Mode**: Process lists of words silently and export results to Excel.
*   **Deep Sorting**: Filters for word type, synonyms, and antonyms.
*   **DWDS Integration**: Direct links to the authoritative DWDS dictionary.
*   **User Profiles**: Notes your name and persists your API key locally.

## 🛠️ Tech Stack

*   **Framework**: Next.js 14 (App Router)
*   **Styling**: Vanilla CSS (Glassmorphism)
*   **State**: React Hooks
*   **Export**: SheetJS (xlsx)

## 📦 Installation & Setup

1.  **Clone the repo**:
    ```bash
    git clone https://github.com/YOUR_USERNAME/vocab-processor.git
    cd vocab-processor
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Open the app**:
    Navigate to [http://localhost:3000](http://localhost:3000).

## 🔑 AI Configuration

You need an [OpenRouter](https://openrouter.ai/) API key. Enter it in the User Profile section (top right) of the app.

## 📄 License

[MIT](LICENSE)
