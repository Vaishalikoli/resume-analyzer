import React from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  Lightbulb, 
  ArrowLeft, 
  Target,
  Award,
  AlertTriangle,
  Info,
  Download
} from 'lucide-react';

const Results = ({ data, onReset }) => {
  const getScoreColor = (score) => {
    if (score >= 70) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBg = (score) => {
    if (score >= 70) return 'bg-green-100';
    if (score >= 50) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getProgressColor = (score) => {
    if (score >= 70) return 'bg-green-500';
    if (score >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getSuggestionIcon = (type) => {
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

  const getSuggestionBg = (type) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      case 'critical':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-blue-50 border-blue-200';
    }
  };

  const downloadReport = () => {
    const report = {
      timestamp: new Date().toISOString(),
      matchScore: data.matchScore,
      matchingSkills: data.matchingSkills,
      missingSkills: data.missingSkills,
      suggestions: data.suggestions,
      resumePreview: data.resumeText
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resume-analysis-report-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header with Score */}
      <div className="bg-white rounded-xl shadow-md p-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className={`p-4 rounded-full ${getScoreBg(data.matchScore)}`}>
              <Award className={`w-10 h-10 ${getScoreColor(data.matchScore)}`} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Analysis Results</h2>
              <p className="text-slate-600">Here's how well your resume matches the job</p>
            </div>
          </div>
          <div className="text-center">
            <div className={`text-5xl font-bold ${getScoreColor(data.matchScore)}`}>
              {data.matchScore}%
            </div>
            <p className="text-sm text-slate-500 mt-1">Match Score</p>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-6">
          <div className="w-full bg-slate-200 rounded-full h-4">
            <div
              className={`h-4 rounded-full transition-all duration-500 ${getProgressColor(data.matchScore)}`}
              style={{ width: `${data.matchScore}%` }}
            />
          </div>
        </div>
      </div>

      {/* Skills Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Matching Skills */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800">
              Matching Skills ({data.matchingSkills.length})
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.matchingSkills.length > 0 ? (
              data.matchingSkills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-slate-500">No matching skills found</p>
            )}
          </div>
        </div>

        {/* Missing Skills */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-red-100 rounded-lg">
              <XCircle className="w-5 h-5 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800">
              Missing Skills ({data.missingSkills.length})
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.missingSkills.length > 0 ? (
              data.missingSkills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-green-600 font-medium">Great! No missing skills</p>
            )}
          </div>
        </div>
      </div>

      {/* Missing Keywords */}
      {data.missingKeywords && data.missingKeywords.length > 0 && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Target className="w-5 h-5 text-orange-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800">
              Missing Keywords to Consider
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.missingKeywords.map((keyword, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Suggestions */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-primary-100 rounded-lg">
            <Lightbulb className="w-5 h-5 text-primary-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-800">
            Improvement Suggestions
          </h3>
        </div>
        <div className="space-y-3">
          {data.suggestions.map((suggestion, index) => (
            <div
              key={index}
              className={`flex items-start gap-3 p-4 rounded-lg border ${getSuggestionBg(suggestion.type)}`}
            >
              {getSuggestionIcon(suggestion.type)}
              <p className="text-slate-700">{suggestion.message}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Resume Preview */}
      {data.resumeText && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">
            Resume Preview (First 1000 chars)
          </h3>
          <div className="p-4 bg-slate-100 rounded-lg overflow-x-auto">
            <pre className="text-sm text-slate-600 whitespace-pre-wrap font-mono">
              {data.resumeText}
            </pre>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={onReset}
          className="flex-1 py-3 px-6 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          Analyze Another Resume
        </button>
        <button
          onClick={downloadReport}
          className="flex-1 py-3 px-6 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center gap-2 shadow-lg"
        >
          <Download className="w-5 h-5" />
          Download Report
        </button>
      </div>
    </div>
  );
};

export default Results;
