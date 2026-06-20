import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import DashboardLayout from '../layouts/DashboardLayout';
import {
  CheckCircle2,
  XCircle,
  Lightbulb,
  ArrowLeft,
  Target,
  Award,
  AlertTriangle,
  Info,
  Download,
  FileText,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Zap,
  BookOpen,
  Briefcase,
  Code,
  Wand2,
  RefreshCw,
  Upload
} from 'lucide-react';

const CircularProgress = ({ score, size = 200, strokeWidth = 12, isSimulated = false }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;

  const getColor = (s) => {
    if (s >= 70) return '#10b981';
    if (s >= 50) return '#f59e0b';
    return '#ef4444';
  };

  const color = getColor(score);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#e2e8f0"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={`transition-all duration-1000 ease-out ${isSimulated ? 'animate-pulse' : ''}`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-slate-900">{score}%</span>
        <span className="text-sm text-slate-500 mt-1">
          {isSimulated ? 'Simulated Score' : 'Match Score'}
        </span>
        {isSimulated && (
          <span className="text-xs text-blue-600 mt-1">What-If Mode</span>
        )}
      </div>
    </div>
  );
};

const SectionCard = ({ title, icon: Icon, score, items, type }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getScoreColor = (s) => {
    if (s >= 70) return 'text-green-600';
    if (s >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getBgColor = (s) => {
    if (s >= 70) return 'bg-green-50';
    if (s >= 50) return 'bg-yellow-50';
    return 'bg-red-50';
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div
        className="p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getBgColor(score)}`}>
            <Icon className={`w-6 h-6 ${getScoreColor(score)}`} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">{title}</h3>
            <p className="text-sm text-slate-500">
              {items.length} {type} found
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className={`text-2xl font-bold ${getScoreColor(score)}`}>
            {score}%
          </span>
          <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
        </div>
      </div>

      {isExpanded && (
        <div className="px-5 pb-5 border-t border-slate-100">
          <div className="pt-4 space-y-2">
            {items.map((item, index) => (
              <div
                key={index}
                className={`flex items-center gap-3 p-3 rounded-lg ${
                  type === 'matched' ? 'bg-green-50' : 'bg-red-50'
                }`}
              >
                {type === 'matched' ? (
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                )}
                <span className={`font-medium ${
                  type === 'matched' ? 'text-green-700' : 'text-red-700'
                }`}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const AISuggestionCard = ({ suggestion, index, onImprove }) => {
  const [showImprove, setShowImprove] = useState(false);

  const getTypeStyles = (type) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'critical':
        return 'bg-red-50 border-red-200 text-red-800';
      default:
        return 'bg-blue-50 border-blue-200 text-blue-800';
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case 'critical':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Info className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <div className={`border rounded-xl p-5 ${getTypeStyles(suggestion.type)}`}>
      <div className="flex items-start gap-3">
        {getIcon(suggestion.type)}
        <div className="flex-1">
          <p className="font-medium">{suggestion.message}</p>
          {suggestion.type !== 'success' && (
            <button
              onClick={() => setShowImprove(!showImprove)}
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-white border border-current rounded-lg text-sm font-medium hover:opacity-80 transition-opacity"
            >
              <Wand2 className="w-4 h-4" />
              {showImprove ? 'Hide Suggestion' : 'Improve This'}
            </button>
          )}
        </div>
      </div>

      {showImprove && (
        <div className="mt-4 p-4 bg-white/70 rounded-lg">
          <p className="text-sm font-medium mb-2">Suggested Improvement:</p>
          <p className="text-sm opacity-80">
            Consider adding specific quantifiable achievements and action verbs to strengthen this section. Use metrics like "increased efficiency by 25%" or "managed team of 10 developers".
          </p>
          <button
            onClick={() => onImprove && onImprove(suggestion)}
            className="mt-3 text-sm font-medium underline hover:no-underline"
          >
            Apply this suggestion
          </button>
        </div>
      )}
    </div>
  );
};

const ResultsPage = () => {
  const { currentAnalysis } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [simulatedScore, setSimulatedScore] = useState(null);
  const [selectedMissingSkills, setSelectedMissingSkills] = useState([]);
  const [aiBulletPoints, setAiBulletPoints] = useState({});
  const [showImprovementModal, setShowImprovementModal] = useState(false);
  const [isGeneratingBullet, setIsGeneratingBullet] = useState(false);

  if (!currentAnalysis) {
    return (
      <DashboardLayout>
        <div className="p-8 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-slate-400" />
            </div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">No Analysis Found</h2>
            <p className="text-slate-600 mb-6">Start by uploading your resume for analysis.</p>
            <Link
              to="/upload"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            >
              <Upload className="w-5 h-5" />
              Analyze Resume
            </Link>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const { matchScore, matchingSkills, missingSkills, missingKeywords, suggestions, resumeText, fileName } = currentAnalysis;

  // Categorize missing skills into Critical and Nice-to-Have
  const categorizeSkills = (skills) => {
    const criticalSkills = ['docker', 'kubernetes', 'aws', 'azure', 'kubernetes', 'ci/cd', 'devops', 'microservices', 'cloud', 'security'];
    return {
      critical: skills.filter(skill => criticalSkills.some(critical => skill.toLowerCase().includes(critical))),
      niceToHave: skills.filter(skill => !criticalSkills.some(critical => skill.toLowerCase().includes(critical)))
    };
  };

  const { critical: criticalSkills, niceToHave: niceToHaveSkills } = categorizeSkills(missingSkills);

  // Calculate simulated score when skills are selected
  const calculateSimulatedScore = () => {
    if (selectedMissingSkills.length === 0) return matchScore;
    const totalSkills = matchingSkills.length + missingSkills.length;
    const newMatchingSkills = matchingSkills.length + selectedMissingSkills.length;
    return Math.round((newMatchingSkills / totalSkills) * 100);
  };

  // Handle skill selection for What-If simulator
  const handleSkillToggle = (skill) => {
    setSelectedMissingSkills(prev => {
      const newSelected = prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill];
      
      // Animate score change
      const newScore = newSelected.length === 0 
        ? matchScore 
        : Math.round(((matchingSkills.length + newSelected.length) / (matchingSkills.length + missingSkills.length)) * 100);
      
      setSimulatedScore(newScore);
      return newSelected;
    });
  };

  // Generate AI bullet point for a missing skill
  const generateAIBulletPoint = async (skill) => {
    setIsGeneratingBullet(true);
    try {
      const response = await fetch('http://localhost:5001/api/generate-bullet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          skill, 
          resumeText: resumeText.substring(0, 500),
          jobDescription: 'DevOps Engineer position requiring cloud infrastructure and automation experience'
        })
      });
      const data = await response.json();
      setAiBulletPoints(prev => ({ ...prev, [skill]: data.bulletPoint }));
    } catch (error) {
      console.error('Error generating bullet point:', error);
      setAiBulletPoints(prev => ({ 
        ...prev, 
        [skill]: `• Demonstrated expertise in ${skill} through implementing scalable solutions and improving system performance by 25%` 
      }));
    } finally {
      setIsGeneratingBullet(false);
    }
  };

  // Handle "New Analysis" click with modal for low scores
  const handleNewAnalysis = () => {
    if (matchScore < 50) {
      setShowImprovementModal(true);
    } else {
      window.location.href = '/upload';
    }
  };

  // Highlight keywords in resume text for heatmap
  const highlightKeywords = (text) => {
    const keywords = [...matchingSkills, ...missingSkills];
    let highlightedText = text;
    
    keywords.forEach(keyword => {
      const regex = new RegExp(`(${keyword})`, 'gi');
      highlightedText = highlightedText.replace(regex, (match) => {
        const isMatched = matchingSkills.some(s => s.toLowerCase() === match.toLowerCase());
        return `<mark class="${isMatched ? 'bg-green-200 px-1 rounded' : 'bg-amber-200 px-1 rounded'}">${match}</mark>`;
      });
    });
    
    return highlightedText;
  };

  // Get display score (simulated or actual)
  const displayScore = simulatedScore !== null ? simulatedScore : matchScore;

  const downloadReport = () => {
    const date = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const getScoreMessage = (score) => {
      if (score >= 70) return 'Great match! Your resume aligns well with this job.';
      if (score >= 50) return 'Fair match. Some improvements needed.';
      return 'Low match. Consider significant improvements.';
    };

    const reportText = `
===============================================
       SMART RESUME ANALYZER REPORT
===============================================

Date: ${date}
File: ${fileName}

-----------------------------------------------
            MATCH SCORE: ${matchScore}%
-----------------------------------------------

${getScoreMessage(matchScore)}

-----------------------------------------------
           SKILLS ANALYSIS
-----------------------------------------------

✓ MATCHING SKILLS (${matchingSkills.length}):
${matchingSkills.map(skill => `  • ${skill}`).join('\n') || '  No matching skills found'}

✗ MISSING SKILLS (${missingSkills.length}):
${missingSkills.map(skill => `  • ${skill}`).join('\n') || '  No missing skills - Great job!'}

-----------------------------------------------
         MISSING KEYWORDS
-----------------------------------------------
${missingKeywords.map(kw => `  • ${kw}`).join('\n') || '  No significant keywords missing'}

-----------------------------------------------
      IMPROVEMENT SUGGESTIONS
-----------------------------------------------
${suggestions.map((sugg, i) => `
${i + 1}. ${sugg.type.toUpperCase()}
   ${sugg.message}
`).join('')}

-----------------------------------------------
        RESUME PREVIEW
-----------------------------------------------
${resumeText}

-----------------------------------------------
         END OF REPORT
-----------------------------------------------
Generated by Smart Resume Analyzer
    `.trim();

    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resume-analysis-report-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getScoreMessage = (score) => {
    if (score >= 70) return 'Great match! Your resume aligns well with this job.';
    if (score >= 50) return 'Fair match. Some improvements needed.';
    return 'Low match. Consider significant improvements.';
  };

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div>
            <Link
              to="/upload"
              className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Upload
            </Link>
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">
              Analysis Results
            </h1>
            <p className="text-slate-600">
              {fileName}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={downloadReport}
              className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download Report
            </button>
            <button
              onClick={handleNewAnalysis}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              New Analysis
            </button>
          </div>
        </div>

        {/* Score Overview */}
        <div className="bg-white rounded-xl border border-slate-200 p-8 mb-8">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <CircularProgress score={displayScore} isSimulated={simulatedScore !== null} />
            </div>
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-xl font-semibold text-slate-900 mb-2">
                {getScoreMessage(displayScore)}
              </h2>
              <p className="text-slate-600 mb-4">
                {simulatedScore !== null 
                  ? `What-If Simulator: Click missing skills in the Skills Analysis tab to see how your score would improve. Currently showing +${simulatedScore - matchScore}% improvement.`
                  : 'Based on our analysis, here\'s how well your resume matches the job requirements. Click missing skills in the Skills Analysis tab to simulate score improvements.'}
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-lg">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span className="text-sm font-medium text-green-700">
                    {matchingSkills.length} Skills Matched
                  </span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-red-50 rounded-lg">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <span className="text-sm font-medium text-red-700">
                    {missingSkills.length} Skills Missing
                  </span>
                </div>
                {selectedMissingSkills.length > 0 && (
                  <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-lg">
                    <div className="w-3 h-3 bg-blue-500 rounded-full" />
                    <span className="text-sm font-medium text-blue-700">
                      {selectedMissingSkills.length} Selected for Simulation
                    </span>
                  </div>
                )}
              </div>
              {selectedMissingSkills.length > 0 && (
                <button
                  onClick={() => {
                    setSelectedMissingSkills([]);
                    setSimulatedScore(null);
                  }}
                  className="mt-3 text-sm text-blue-600 hover:text-blue-800 underline"
                >
                  Reset Simulation
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 mb-6 border-b border-slate-200">
          {[
            { id: 'overview', label: 'Overview', icon: Target },
            { id: 'skills', label: 'Skills Analysis', icon: Code },
            { id: 'suggestions', label: 'AI Suggestions', icon: Sparkles },
            { id: 'preview', label: 'Resume Preview', icon: FileText }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors ${
                activeTab === tab.id
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SectionCard
                title="Skills Match"
                icon={Code}
                score={matchingSkills.length > 0 ? Math.round((matchingSkills.length / (matchingSkills.length + missingSkills.length)) * 100) : 0}
                items={matchingSkills.slice(0, 5)}
                type="matched"
              />
              <SectionCard
                title="Missing Keywords"
                icon={BookOpen}
                score={missingKeywords.length > 0 ? Math.max(0, 100 - missingKeywords.length * 5) : 100}
                items={missingKeywords.slice(0, 5)}
                type="missing"
              />
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-6">
              {/* Matching Skills */}
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-green-100 rounded-xl">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Matching Skills</h3>
                    <p className="text-sm text-slate-500">{matchingSkills.length} skills found</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {matchingSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-sm font-medium border border-green-200 hover:bg-green-200 transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing Skills - Categorized */}
              <div className="space-y-6">
                {/* Critical Skills */}
                {criticalSkills.length > 0 && (
                  <div className="bg-white rounded-xl border border-red-200 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 bg-red-100 rounded-xl">
                        <AlertTriangle className="w-6 h-6 text-red-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900">Critical Missing Skills</h3>
                        <p className="text-sm text-slate-500">{criticalSkills.length} high-priority skills to add</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {criticalSkills.map((skill, index) => (
                        <div
                          key={index}
                          className={`p-3 rounded-lg border transition-all ${
                            selectedMissingSkills.includes(skill)
                              ? 'bg-blue-50 border-blue-300'
                              : 'bg-red-50 border-red-200 hover:bg-red-100'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3 flex-1">
                              <button
                                onClick={() => handleSkillToggle(skill)}
                                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                                  selectedMissingSkills.includes(skill)
                                    ? 'bg-blue-500 border-blue-500 text-white'
                                    : 'border-red-300 hover:border-red-500'
                                }`}
                              >
                                {selectedMissingSkills.includes(skill) && (
                                  <CheckCircle2 className="w-4 h-4" />
                                )}
                              </button>
                              <span className={`font-medium ${
                                selectedMissingSkills.includes(skill)
                                  ? 'text-blue-700'
                                  : 'text-red-700'
                              }`}>
                                {skill}
                              </span>
                              <span className="text-xs text-slate-500">Click to simulate having this skill</span>
                            </div>
                            <button
                              onClick={() => generateAIBulletPoint(skill)}
                              disabled={isGeneratingBullet}
                              className="flex items-center gap-2 px-3 py-1.5 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-200 transition-colors disabled:opacity-50"
                            >
                              <Wand2 className="w-4 h-4" />
                              {isGeneratingBullet ? 'Generating...' : 'Generate with AI'}
                            </button>
                          </div>
                          {aiBulletPoints[skill] && (
                            <div className="mt-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                              <p className="text-sm text-purple-800">{aiBulletPoints[skill]}</p>
                              <button
                                onClick={() => navigator.clipboard.writeText(aiBulletPoints[skill])}
                                className="mt-2 text-xs text-purple-600 hover:text-purple-800 underline"
                              >
                                Copy to clipboard
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Nice-to-Have Skills */}
                {niceToHaveSkills.length > 0 && (
                  <div className="bg-white rounded-xl border border-slate-200 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 bg-slate-100 rounded-xl">
                        <Info className="w-6 h-6 text-slate-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900">Nice-to-Have Skills</h3>
                        <p className="text-sm text-slate-500">{niceToHaveSkills.length} additional skills to consider</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {niceToHaveSkills.map((skill, index) => (
                        <div
                          key={index}
                          className={`p-3 rounded-lg border transition-all ${
                            selectedMissingSkills.includes(skill)
                              ? 'bg-blue-50 border-blue-300'
                              : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3 flex-1">
                              <button
                                onClick={() => handleSkillToggle(skill)}
                                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                                  selectedMissingSkills.includes(skill)
                                    ? 'bg-blue-500 border-blue-500 text-white'
                                    : 'border-slate-300 hover:border-slate-500'
                                }`}
                              >
                                {selectedMissingSkills.includes(skill) && (
                                  <CheckCircle2 className="w-4 h-4" />
                                )}
                              </button>
                              <span className={`font-medium ${
                                selectedMissingSkills.includes(skill)
                                  ? 'text-blue-700'
                                  : 'text-slate-700'
                              }`}>
                                {skill}
                              </span>
                              <span className="text-xs text-slate-500">Click to simulate having this skill</span>
                            </div>
                            <button
                              onClick={() => generateAIBulletPoint(skill)}
                              disabled={isGeneratingBullet}
                              className="flex items-center gap-2 px-3 py-1.5 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-200 transition-colors disabled:opacity-50"
                            >
                              <Wand2 className="w-4 h-4" />
                              {isGeneratingBullet ? 'Generating...' : 'Generate with AI'}
                            </button>
                          </div>
                          {aiBulletPoints[skill] && (
                            <div className="mt-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                              <p className="text-sm text-purple-800">{aiBulletPoints[skill]}</p>
                              <button
                                onClick={() => navigator.clipboard.writeText(aiBulletPoints[skill])}
                                className="mt-2 text-xs text-purple-600 hover:text-purple-800 underline"
                              >
                                Copy to clipboard
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'suggestions' && (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <Sparkles className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">AI-Powered Suggestions</h3>
                    <p className="text-sm text-slate-600">Actionable insights to improve your resume</p>
                  </div>
                </div>
              </div>
              {suggestions.map((suggestion, index) => (
                <AISuggestionCard
                  key={index}
                  suggestion={suggestion}
                  index={index}
                />
              ))}
            </div>
          )}

          {activeTab === 'preview' && (
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="p-4 border-b border-slate-100 bg-slate-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-slate-500" />
                    <h3 className="font-semibold text-slate-900">Resume Preview with Heatmap</h3>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-200 rounded" />
                      <span className="text-slate-600">Matched Keywords</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-amber-200 rounded" />
                      <span className="text-slate-600">Missing Keywords</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div 
                  className="text-sm text-slate-600 whitespace-pre-wrap font-mono leading-relaxed max-h-96 overflow-y-auto"
                  dangerouslySetInnerHTML={{ __html: highlightKeywords(resumeText) }}
                />
              </div>
            </div>
          )}
        </div>

        {/* AI Improvement Modal */}
        {showImprovementModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-amber-100 rounded-xl">
                  <Lightbulb className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Improve Your Resume First?</h3>
                  <p className="text-sm text-slate-600">Your match score is below 50%</p>
                </div>
              </div>
              <p className="text-slate-600 mb-6">
                Before starting a new analysis, would you like to apply AI-powered structural improvements to your resume? Our AI can help you reorganize sections, enhance bullet points, and optimize for ATS systems.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowImprovementModal(false);
                    window.location.href = '/upload';
                  }}
                  className="flex-1 px-4 py-3 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition-colors"
                >
                  Skip, Start New Analysis
                </button>
                <button
                  onClick={() => {
                    setShowImprovementModal(false);
                    setActiveTab('suggestions');
                  }}
                  className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Apply AI Improvements
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ResultsPage;
