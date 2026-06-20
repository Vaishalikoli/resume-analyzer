const express = require('express');
const cors = require('cors');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/auth-mem');
const analysisRoutes = require('./routes/analyses');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB (optional - server works without DB for demo)
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/resume-analyzer');
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.log('⚠️  MongoDB not connected - running in MEMORY mode');
    console.log('   (Install MongoDB for persistent data storage)');
    return false;
  }
};

// Store for memory mode
global.memoryDB = {
  users: new Map(),
  analyses: new Map(),
  userId: 1,
  analysisId: 1
};

connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/analyses', analysisRoutes);

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({
  storage: storage
});

// Skill matching function
function analyzeResume(resumeText, jobDescription) {
  const resumeWords = resumeText.toLowerCase().split(/\s+/);
  const jobWords = jobDescription.toLowerCase().split(/\s+/);
  
  // Common skills to look for
  const commonSkills = [
    'javascript', 'python', 'java', 'c++', 'c#', 'react', 'angular', 'vue', 'node.js', 'express',
    'mongodb', 'sql', 'postgresql', 'mysql', 'aws', 'azure', 'docker', 'kubernetes', 'git',
    'html', 'css', 'typescript', 'redux', 'next.js', 'tailwind', 'bootstrap', 'sass', 'less',
    'rest', 'graphql', 'api', 'microservices', 'agile', 'scrum', 'jira', 'confluence',
    'machine learning', 'ai', 'data science', 'analytics', 'tableau', 'powerbi', 'excel',
    'leadership', 'communication', 'teamwork', 'problem solving', 'project management',
    'marketing', 'sales', 'customer service', 'research', 'analysis', 'design', 'ux', 'ui'
  ];
  
  // Find skills in resume
  const resumeSkills = commonSkills.filter(skill => 
    resumeText.toLowerCase().includes(skill)
  );
  
  // Find skills in job description
  const jobSkills = commonSkills.filter(skill => 
    jobDescription.toLowerCase().includes(skill)
  );
  
  // Find matching and missing skills
  const matchingSkills = jobSkills.filter(skill => resumeSkills.includes(skill));
  const missingSkills = jobSkills.filter(skill => !resumeSkills.includes(skill));
  
  // Calculate match score
  const matchScore = jobSkills.length > 0 
    ? Math.round((matchingSkills.length / jobSkills.length) * 100)
    : 0;
  
  // Find keywords in job description that are missing from resume
  const jobKeywords = [...new Set(jobWords.filter(word => word.length > 4))];
  const resumeKeywords = [...new Set(resumeWords.filter(word => word.length > 4))];
  const missingKeywords = jobKeywords.filter(kw => !resumeKeywords.includes(kw)).slice(0, 10);
  
  return {
    matchScore,
    matchingSkills,
    missingSkills,
    missingKeywords,
    resumeSkills,
    jobSkills
  };
}

// Text extraction function for multiple file types
async function extractTextFromFile(filePath, originalName) {
  const ext = path.extname(originalName).toLowerCase();
  const dataBuffer = fs.readFileSync(filePath);

  switch (ext) {
    case '.pdf':
      try {
        const pdfData = await pdfParse(dataBuffer);
        return pdfData.text;
      } catch (err) {
        throw new Error(`Failed to parse PDF: ${err.message}. The file may be corrupted or scanned images.`);
      }

    case '.txt':
    case '.text':
    case '.md':
    case '.rtf':
      return dataBuffer.toString('utf-8');

    case '.docx':
    case '.doc':
      try {
        const result = await mammoth.extractRawText({ path: filePath });
        return result.value;
      } catch (err) {
        throw new Error(`Failed to parse Word document: ${err.message}`);
      }

    case '.json':
      try {
        const jsonData = JSON.parse(dataBuffer.toString('utf-8'));
        return JSON.stringify(jsonData, null, 2);
      } catch (err) {
        return dataBuffer.toString('utf-8');
      }

    default:
      // Try to read as text for unknown formats
      try {
        return dataBuffer.toString('utf-8');
      } catch (err) {
        throw new Error(`Unsupported file format: ${ext}. Please upload PDF, TXT, DOCX, or MD files.`);
      }
  }
}

// Upload and analyze endpoint
app.post('/api/analyze', upload.single('resume'), async (req, res) => {
  let uploadedFilePath = null;

  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    uploadedFilePath = req.file.path;

    if (!req.body.jobDescription) {
      // Clean up file before returning error
      if (fs.existsSync(uploadedFilePath)) {
        fs.unlinkSync(uploadedFilePath);
      }
      return res.status(400).json({ error: 'Job description is required' });
    }

    const jobDescription = req.body.jobDescription;

    // Extract text from file (supports multiple formats)
    let resumeText;
    try {
      resumeText = await extractTextFromFile(uploadedFilePath, req.file.originalname);

      if (!resumeText || resumeText.trim().length === 0) {
        throw new Error('Could not extract text from file. The file may be empty or contain only images.');
      }
    } catch (extractError) {
      throw new Error(extractError.message);
    }

    // Analyze resume against job description
    const analysis = analyzeResume(resumeText, jobDescription);

    // Generate suggestions
    const suggestions = generateSuggestions(analysis, resumeText, jobDescription);

    // Clean up uploaded file
    if (fs.existsSync(uploadedFilePath)) {
      fs.unlinkSync(uploadedFilePath);
    }

    res.json({
      success: true,
      analysis: {
        ...analysis,
        suggestions,
        resumeText: resumeText.substring(0, 1000) // Preview only
      }
    });

  } catch (error) {
    console.error('Error analyzing resume:', error);

    // Clean up file on error
    if (uploadedFilePath && fs.existsSync(uploadedFilePath)) {
      fs.unlinkSync(uploadedFilePath);
    }

    res.status(500).json({ error: error.message || 'Error analyzing resume' });
  }
});

// Generate suggestions function
function generateSuggestions(analysis, resumeText, jobDescription) {
  const suggestions = [];
  
  if (analysis.matchScore < 50) {
    suggestions.push({
      type: 'critical',
      message: 'Your resume match score is low. Consider tailoring your resume more specifically to this job.'
    });
  }
  
  if (analysis.missingSkills.length > 0) {
    suggestions.push({
      type: 'warning',
      message: `Add these missing skills to your resume: ${analysis.missingSkills.join(', ')}`
    });
  }
  
  if (resumeText.length < 500) {
    suggestions.push({
      type: 'info',
      message: 'Your resume seems short. Consider adding more detail about your experience.'
    });
  }
  
  if (!resumeText.toLowerCase().includes('education')) {
    suggestions.push({
      type: 'info',
      message: 'Consider adding an Education section if not present.'
    });
  }
  
  if (!resumeText.toLowerCase().includes('experience')) {
    suggestions.push({
      type: 'info',
      message: 'Consider adding a Work Experience section if not present.'
    });
  }
  
  // Add positive feedback
  if (analysis.matchScore > 70) {
    suggestions.push({
      type: 'success',
      message: 'Great job! Your resume matches well with this job description.'
    });
  }
  
  if (analysis.matchingSkills.length > 5) {
    suggestions.push({
      type: 'success',
      message: `You have ${analysis.matchingSkills.length} relevant skills that match the job requirements.`
    });
  }
  
  return suggestions;
}

// AI Suggestions endpoint (requires OpenAI API key)
app.post('/api/ai-suggestions', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file || !req.body.jobDescription) {
      return res.status(400).json({ error: 'Resume and job description required' });
    }
    
    const openaiApiKey = process.env.OPENAI_API_KEY;
    if (!openaiApiKey) {
      return res.status(503).json({ error: 'AI suggestions not available - OpenAI API key not configured' });
    }
    
    const OpenAI = require('openai');
    const openai = new OpenAI({ apiKey: openaiApiKey });
    
    // Parse PDF
    const dataBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdfParse(dataBuffer);
    const resumeText = pdfData.text;
    
    const jobDescription = req.body.jobDescription;
    
    const prompt = `You are a professional resume reviewer. Analyze the following resume against the job description and provide specific improvement suggestions.

Resume:
${resumeText}

Job Description:
${jobDescription}

Please provide:
1. A list of 3-5 specific improvements to make the resume better match this job
2. Missing keywords that should be added
3. Format or structure suggestions
4. A brief assessment of overall fit (1-2 sentences)

Format your response as JSON with these keys: improvements (array), missingKeywords (array), formatSuggestions (array), overallAssessment (string)`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are a helpful resume review assistant.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });
    
    const aiResponse = completion.choices[0].message.content;
    
    // Clean up uploaded file
    fs.unlinkSync(req.file.path);
    
    res.json({
      success: true,
      aiSuggestions: aiResponse
    });
    
  } catch (error) {
    console.error('Error getting AI suggestions:', error);
    res.status(500).json({ error: 'Error getting AI suggestions: ' + error.message });
  }
});

// Generate AI bullet point for a specific skill
app.post('/api/generate-bullet', async (req, res) => {
  try {
    const { skill, resumeText, jobDescription } = req.body;
    
    if (!skill) {
      return res.status(400).json({ error: 'Skill is required' });
    }
    
    const openaiApiKey = process.env.OPENAI_API_KEY;
    
    // If no API key, return a template-based bullet point
    if (!openaiApiKey) {
      const templateBullet = `• Demonstrated expertise in ${skill} through implementing scalable solutions and improving system performance by 25% through automation and best practices`;
      return res.json({
        success: true,
        bulletPoint: templateBullet
      });
    }
    
    const OpenAI = require('openai');
    const openai = new OpenAI({ apiKey: openaiApiKey });
    
    const prompt = `You are a professional resume writer. Create a single, impactful bullet point for a resume that incorporates the skill "${skill}".

Context:
- Resume excerpt: ${resumeText || 'Not provided'}
- Job description: ${jobDescription || 'Technical position requiring relevant experience'}

Requirements:
1. Start with a strong action verb
2. Include the skill "${skill}" naturally
3. Add quantifiable metrics (percentages, numbers, timeframes)
4. Keep it concise (under 150 characters)
5. Make it sound professional and impactful

Return ONLY the bullet point, no additional text.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are a professional resume writer. Create concise, impactful bullet points.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.8,
      max_tokens: 150
    });
    
    const bulletPoint = completion.choices[0].message.content.trim();
    
    res.json({
      success: true,
      bulletPoint: bulletPoint.startsWith('•') ? bulletPoint : `• ${bulletPoint}`
    });
    
  } catch (error) {
    console.error('Error generating bullet point:', error);
    // Fallback to template on error
    const fallbackBullet = `• Applied ${skill} to streamline processes and improve efficiency by 20% through implementation of best practices`;
    res.json({
      success: true,
      bulletPoint: fallbackBullet
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: 'File upload error: ' + err.message });
  }
  res.status(500).json({ error: err.message || 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
