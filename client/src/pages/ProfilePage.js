import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import DashboardLayout from '../layouts/DashboardLayout';
import authService from '../services/authService';
import {
  User,
  Mail,
  Calendar,
  FileText,
  Award,
  Settings,
  Bell,
  Shield,
  LogOut,
  Camera,
  Edit3,
  Check,
  X,
  Lock,
  Key,
  Smartphone,
  Globe,
  Moon,
  Palette,
  ChevronRight,
  TrendingUp,
  Clock,
  Zap,
  Star,
  Trash2,
  AlertTriangle,
  CreditCard,
  Download
} from 'lucide-react';

const ProfilePage = () => {
  const { user, logout, history } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || ''
  });
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [activeTab, setActiveTab] = useState('general');

  const memberSince = user?.createdAt 
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'N/A';

  const handleSave = async () => {
    setIsLoading(true);
    try {
      await authService.updateProfile(formData.name, formData.email);
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const stats = [
    {
      label: 'Total Analyses',
      value: history.length,
      icon: FileText,
      color: 'blue',
      trend: '+12%'
    },
    {
      label: 'Best Score',
      value: history.length > 0
        ? `${Math.max(...history.map(h => h.matchScore || 0))}%`
        : 'N/A',
      icon: Award,
      color: 'green',
      trend: 'Top'
    },
    {
      label: 'Member Since',
      value: memberSince,
      icon: Calendar,
      color: 'purple',
      trend: 'Active'
    },
    {
      label: 'Avg Score',
      value: history.length > 0
        ? `${Math.round(history.reduce((a, b) => a + (b.matchScore || 0), 0) / history.length)}%`
        : 'N/A',
      icon: TrendingUp,
      color: 'orange',
      trend: 'Good'
    }
  ];

  const settingsGroups = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Personal Information', desc: 'Update your name and email', color: 'blue' },
        { icon: Lock, label: 'Password & Security', desc: 'Change password, 2FA settings', color: 'red', onClick: () => setShowPasswordModal(true) },
        { icon: Key, label: 'API Keys', desc: 'Manage your API access tokens', color: 'orange' },
      ]
    },
    {
      title: 'Preferences',
      items: [
        { icon: Bell, label: 'Notifications', desc: 'Email alerts and push notifications', color: 'purple' },
        { icon: Moon, label: 'Appearance', desc: 'Dark mode, theme preferences', color: 'indigo' },
        { icon: Globe, label: 'Language', desc: 'English (US)', color: 'cyan' },
      ]
    },
    {
      title: 'Billing',
      items: [
        { icon: CreditCard, label: 'Subscription', desc: 'Free Plan - Upgrade to Pro', color: 'green' },
        { icon: Download, label: 'Data Export', desc: 'Download your data', color: 'blue' },
      ]
    }
  ];

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8 max-w-6xl mx-auto">
        {/* Header with Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Profile & Settings</h1>
            <p className="text-slate-600 mt-1">Manage your account, preferences, and data</p>
          </div>
          <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200">
            {[
              { id: 'general', label: 'General', icon: User },
              { id: 'security', label: 'Security', icon: Shield },
              { id: 'notifications', label: 'Notifications', icon: Bell },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'general' && (
          <>
            {/* Profile Hero Card */}
            <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-2xl p-8 mb-8 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-black/10" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
              
              <div className="relative flex flex-col md:flex-row items-center gap-6">
                <div className="relative">
                  <div className="w-28 h-28 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-4xl font-bold border-4 border-white/30">
                    {user?.name?.[0] || 'U'}
                  </div>
                  <button className="absolute -bottom-1 -right-1 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
                    <Camera className="w-5 h-5 text-slate-700" />
                  </button>
                </div>
                
                <div className="text-center md:text-left flex-1">
                  {isEditing ? (
                    <div className="space-y-3 max-w-md">
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                        placeholder="Your name"
                      />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                        placeholder="Your email"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={handleSave}
                          disabled={isLoading}
                          className="flex items-center gap-2 px-4 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-white/90 transition-colors"
                        >
                          {isLoading ? 'Saving...' : <><Check className="w-4 h-4" /> Save</>}
                        </button>
                        <button
                          onClick={() => setIsEditing(false)}
                          className="flex items-center gap-2 px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors"
                        >
                          <X className="w-4 h-4" /> Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h2 className="text-3xl font-bold">{user?.name || 'User'}</h2>
                      <p className="text-white/80 text-lg flex items-center justify-center md:justify-start gap-2 mt-1">
                        <Mail className="w-4 h-4" />
                        {user?.email || 'user@example.com'}
                      </p>
                      <div className="flex items-center justify-center md:justify-start gap-3 mt-4">
                        <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium flex items-center gap-1">
                          <Star className="w-3 h-3" />
                          Free Plan
                        </span>
                        <span className="px-3 py-1 bg-green-400/30 backdrop-blur-sm rounded-full text-sm font-medium flex items-center gap-1">
                          <Zap className="w-3 h-3" />
                          Active
                        </span>
                        <button
                          onClick={() => setIsEditing(true)}
                          className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium hover:bg-white/30 transition-colors flex items-center gap-1"
                        >
                          <Edit3 className="w-3 h-3" />
                          Edit Profile
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-2xl border border-slate-200 hover:shadow-lg transition-shadow group"
                >
                  <div className={`w-12 h-12 bg-${stat.color}-50 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                  </div>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
                  <span className={`inline-flex items-center gap-1 text-xs font-medium text-${stat.color}-600 mt-2`}>
                    <TrendingUp className="w-3 h-3" />
                    {stat.trend}
                  </span>
                </div>
              ))}
            </div>

            {/* Settings Groups */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {settingsGroups.map((group, groupIndex) => (
                <div key={groupIndex} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                  <div className="p-6 border-b border-slate-100">
                    <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                      <Settings className="w-4 h-4 text-slate-400" />
                      {group.title}
                    </h3>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {group.items.map((item, itemIndex) => (
                      <div
                        key={itemIndex}
                        onClick={item.onClick}
                        className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer group"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 bg-${item.color}-50 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                            <item.icon className={`w-5 h-5 text-${item.color}-600`} />
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">{item.label}</p>
                            <p className="text-sm text-slate-500">{item.desc}</p>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'security' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  Security Settings
                </h3>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <Check className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">Password</p>
                      <p className="text-sm text-slate-500">Last changed 30 days ago</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowPasswordModal(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Change
                  </button>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <Smartphone className="w-5 h-5 text-yellow-600" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">Two-Factor Authentication</p>
                      <p className="text-sm text-slate-500">Not enabled</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg font-medium hover:bg-slate-300 transition-colors">
                    Enable
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
              <h3 className="font-semibold text-red-900 flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5" />
                Danger Zone
              </h3>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-red-900">Delete Account</p>
                  <p className="text-sm text-red-700">This action cannot be undone</p>
                </div>
                <button className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center gap-2">
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h3 className="font-semibold text-slate-900">Notification Preferences</h3>
            </div>
            {[
              { label: 'Email Notifications', desc: 'Receive updates about your analyses', enabled: true },
              { label: 'Weekly Reports', desc: 'Get weekly summary of your activity', enabled: true },
              { label: 'New Features', desc: 'Be the first to know about new features', enabled: false },
              { label: 'Marketing Emails', desc: 'Receive promotional content', enabled: false },
            ].map((item, index) => (
              <div key={index} className="p-6 flex items-center justify-between border-b border-slate-100 last:border-0">
                <div>
                  <p className="font-medium text-slate-900">{item.label}</p>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked={item.enabled} className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            ))}
          </div>
        )}

        {/* Sign Out Button */}
        <button
          onClick={logout}
          className="mt-8 w-full p-4 bg-white border border-red-200 rounded-xl text-red-600 font-medium hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>

        {/* Password Change Modal */}
        {showPasswordModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Change Password</h3>
              <div className="space-y-4">
                <input
                  type="password"
                  placeholder="Current password"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="password"
                  placeholder="New password"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="password"
                  placeholder="Confirm new password"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowPasswordModal(false)}
                  className="flex-1 py-3 border border-slate-200 rounded-xl font-medium hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowPasswordModal(false)}
                  className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
                >
                  Update Password
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ProfilePage;
