# Resume Analyzer

A full-stack application that analyzes resumes against job descriptions, providing match scores, missing skills identification, and improvement suggestions.

## Features

### Core Features (MVP)
- PDF Resume Upload
- Text extraction from PDF files
- Job description input
- Match score calculation (%)
- Missing skills identification
- Improvement suggestions

### Advanced Features
- AI-powered suggestions (optional - requires OpenAI API key)
- Missing keywords detection
- Resume preview
- Download analysis report as JSON
- Beautiful, responsive UI with Tailwind CSS

## Tech Stack

### Frontend
- React.js 18
- Tailwind CSS
- Lucide React (icons)
- Axios (HTTP requests)

### Backend
- Node.js
- Express.js
- Multer (file upload)
- pdf-parse (PDF text extraction)
- OpenAI API (optional AI suggestions)

## Project Structure

```
resume-analyzer/
├── client/                  # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── UploadForm.js
│   │   │   └── Results.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── tailwind.config.js
├── server/                  # Node.js backend
│   ├── uploads/            # Temporary upload directory
│   ├── server.js           # Main server file
│   ├── package.json
│   └── .env.example        # Environment variables template
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd resume-analyzer
```

2. Install backend dependencies
```bash
cd server
npm install
```

3. Install frontend dependencies
```bash
cd ../client
npm install
```

### Running the Application

1. Start the backend server (from the server directory)
```bash
cd server
npm start
# Or for development with auto-reload
npm run dev
```
The server will run on http://localhost:5000

2. Start the frontend (from the client directory in a new terminal)
```bash
cd client
npm start
```
The React app will run on http://localhost:3000

### Optional: Enable AI Suggestions

To enable AI-powered suggestions:

1. Copy the environment template:
```bash
cd server
cp .env.example .env
```

2. Add your OpenAI API key to the `.env` file:
```
OPENAI_API_KEY=your_openai_api_key_here
```

## How to Use

1. **Upload Your Resume**: Click or drag-and-drop your PDF resume
2. **Enter Job Description**: Paste the job description you're applying for
3. **Analyze**: Click "Analyze Resume" button
4. **View Results**: See your match score, missing skills, and suggestions
5. **Download Report**: Save your analysis as a JSON file

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/analyze | Upload resume and get analysis |
| POST | /api/ai-suggestions | Get AI-powered suggestions (requires API key) |
| GET | /api/health | Health check |

## Deployment

### Backend Deployment (Render/Railway)
1. Push your code to GitHub
2. Connect your repository to Render or Railway
3. Set environment variables (if using AI features)
4. Deploy

### Frontend Deployment (Vercel/Netlify)
1. Push your code to GitHub
2. Import the client directory to Vercel or Netlify
3. Set the build command: `npm run build`
4. Deploy

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| OPENAI_API_KEY | No | For AI suggestions feature |
| PORT | No | Server port (default: 5000) |

## License

MIT

## Acknowledgments

- Built with React, Node.js, and Tailwind CSS
- Icons by Lucide
