import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import DashboardLayout from '../layouts/DashboardLayout';
import {
  Upload,
  TrendingUp,
  FileText,
  Award,
  Clock,
  ArrowRight,
  Zap,
  BarChart3,
  Target
} from 'lucide-react';

const DashboardPage = () => {
  const { history, user } = useApp();

  // Calculate stats
  const totalAnalyses = history.length;
  const avgScore = history.length > 0
    ? Math.round(history.reduce((acc, item) => acc + item.matchScore, 0) / history.length)
    : 0;
  const recentAnalyses = history.slice(0, 5);

  const stats = [
    {
      title: 'Total Analyses',
      value: totalAnalyses,
      icon: FileText,
      color: 'blue',
      trend: '+12%'
    },
    {
      title: 'Average Match Score',
      value: `${avgScore}%`,
      icon: Target,
      color: 'green',
      trend: avgScore > 70 ? 'Good' : avgScore > 50 ? 'Fair' : 'Needs Work'
    },
    {
      title: 'Best Score',
      value: history.length > 0
        ? `${Math.max(...history.map(h => h.matchScore))}%`
        : '0%',
      icon: Award,
      color: 'purple',
      trend: 'Top Performance'
    },
    {
      title: 'Recent Activity',
      value: recentAnalyses.length,
      icon: Clock,
      color: 'orange',
      trend: 'Last 24h'
    }
  ];

  const getScoreColor = (score) => {
    if (score >= 70) return 'text-green-600 bg-green-50';
    if (score >= 50) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getScoreBarColor = (score) => {
    if (score >= 70) return 'bg-green-500';
    if (score >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">
            Welcome back, {user?.name?.split(' ')[0] || 'User'}! 👋
          </h1>
          <p className="text-slate-600 mt-1">
            Here's what's happening with your resume analyses.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl border border-slate-200 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-slate-900 mt-2">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${
                  stat.color === 'blue' ? 'bg-blue-50' :
                  stat.color === 'green' ? 'bg-green-50' :
                  stat.color === 'purple' ? 'bg-purple-50' :
                  'bg-orange-50'
                }`}>
                  <stat.icon className={`w-5 h-5 ${
                    stat.color === 'blue' ? 'text-blue-600' :
                    stat.color === 'green' ? 'text-green-600' :
                    stat.color === 'purple' ? 'text-purple-600' :
                    'text-orange-600'
                  }`} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-500">{stat.trend}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Start New Analysis */}
          <Link
            to="/upload"
            className="lg:col-span-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl p-6 text-white hover:shadow-lg hover:shadow-blue-500/25 transition-all group"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2">Start New Analysis</h3>
                <p className="text-blue-100">
                  Upload your resume and compare it against a job description.
                </p>
              </div>
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Upload className="w-7 h-7" />
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2 text-sm font-medium">
              Analyze Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Pro Tip */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-amber-600" />
              <h3 className="font-semibold text-amber-900">Pro Tip</h3>
            </div>
            <p className="text-sm text-amber-800">
              Include keywords from the job description in your resume to improve your match score by up to 40%.
            </p>
          </div>
        </div>

        {/* Recent Analyses */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Recent Analyses</h2>
            <Link
              to="/history"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {recentAnalyses.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {recentAnalyses.map((item) => (
                <div
                  key={item.id}
                  className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-slate-500" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{item.fileName}</p>
                      <p className="text-sm text-slate-500">
                        {new Date(item.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(item.matchScore)}`}>
                        <BarChart3 className="w-4 h-4" />
                        {item.matchScore}% Match
                      </div>
                    </div>
                    <div className="w-32 hidden sm:block">
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getScoreBarColor(item.matchScore)} transition-all duration-500`}
                          style={{ width: `${item.matchScore}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-slate-400" />
              </div>
              <p className="text-slate-600 mb-4">No analyses yet</p>
              <Link
                to="/upload"
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                <Upload className="w-4 h-4" />
                Start Your First Analysis
              </Link>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;
