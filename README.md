# 🧠 Check Models in Gemini API

This project allows you to **list and check available models** from the **Google Gemini API** using Node.js.

---

## 🚀 Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone <your-repo-link>
cd <your-project-folder>
```

### 2️⃣ Install Node Modules

```bash
npm install
```

### 3️⃣ Install Dependencies

```bash
npm install @google/generative-ai dotenv
```

---

## 🔐 Environment Variables

Create a `.env` file in the project root and add your **Gemini API key**:

```env
GEMINI_API_KEY=your_api_key_here
```

> 💡 Replace `your_api_key_here` with your actual Gemini API key.

---

## ▶️ Run the Project

Use the following command to execute the script:

```bash
node listModels.js
```

> Example:
>
> ```bash
> node .\listModels.js
> ```

---

## 📦 Output

This script will display a list of available models from the Gemini API in your terminal.

---

## 🧰 Requirements

* Node.js v18+
* Gemini API key from [Google AI Studio](https://aistudio.google.com/)