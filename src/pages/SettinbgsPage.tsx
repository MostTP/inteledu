import React, { useState, useRef, useEffect } from 'react';
import StudentSidebar from '../Components/StudentSidebar';
import { useAuth } from '../hooks/useAuth';
import { authApi } from '../api/auth';

type Tab = 'profile' | 'preferences' | 'security';

const tabs = [
  {
    id: 'profile' as Tab,
    label: 'Profile',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
  },
  {
    id: 'preferences' as Tab,
    label: 'Preferences',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 10-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 10-3 0m-9.75 0h9.75" />
      </svg>
    ),
  },
  {
    id: 'security' as Tab,
    label: 'Security',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
];

export default function SettingsPage() {
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  
  // Profile state
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [profile, setProfile] = useState({
    fullName: '',
    email: '',
    institution: '',
    department: '',
  });
  
  // Preferences state
  const [preferences, setPreferences] = useState({
    theme: 'light' as 'light' | 'dark' | 'system',
    language: '',
    timezone: '',
    highContrast: false,
    reducedMotion: false,
  });
  
  // Security state
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: '',
  });
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load user data when available
  useEffect(() => {
    if (user) {
      setProfile({
        fullName: user.full_name || '',
        email: user.email || '',
        institution: user.institution || '',
        department: user.department || '',
      });
    }
  }, [user]);

  const handlePhotoChange = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log('Selected photo:', file.name);
      // TODO: Implement avatar upload API
    }
  };

  const handleProfileSave = async () => {
    setIsSaving(true);
    setSaveMessage('');
    try {
      const nameParts = profile.fullName.trim().split(' ');
      await updateProfile({
        first_name: nameParts[0] || '',
        last_name: nameParts.slice(1).join(' ') || '',
        email: profile.email,
        institution: profile.institution,
        department: profile.department,
      });
      setSaveMessage('Profile updated successfully!');
      setTimeout(() => setSaveMessage(''), 3000);
    } catch (err) {
      setSaveMessage(err instanceof Error ? err.message : 'Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  const handlePasswordChange = async () => {
    setPasswordMessage('');
    
    if (!passwords.current || !passwords.new || !passwords.confirm) {
      setPasswordMessage('All fields are required');
      return;
    }
    
    if (passwords.new !== passwords.confirm) {
      setPasswordMessage('New passwords do not match');
      return;
    }
    
    if (passwords.new.length < 8) {
      setPasswordMessage('Password must be at least 8 characters');
      return;
    }

    setIsChangingPassword(true);
    try {
      const response = await authApi.changePassword({
        old_password: passwords.current,
        new_password: passwords.new,
        new_password_confirm: passwords.confirm,
      });
      
      // Update token after password change
      localStorage.setItem('token', response.token);
      
      setPasswords({ current: '', new: '', confirm: '' });
      setPasswordMessage('Password updated successfully!');
      setTimeout(() => setPasswordMessage(''), 3000);
    } catch (err) {
      setPasswordMessage(err instanceof Error ? err.message : 'Failed to update password');
    } finally {
      setIsChangingPassword(false);
    }
  };

  const Toggle = ({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) => (
    <button
      onClick={() => onChange(!checked)}
      className="relative w-11 h-6 rounded-full transition-colors cursor-pointer border-none"
      style={{ backgroundColor: checked ? '#4f46e5' : '#d1d5db' }}
    >
      <div
        className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform"
        style={{ transform: checked ? 'translateX(20px)' : 'translateX(0)' }}
      />
    </button>
  );

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#f9fafb', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      
      {/* Sidebar */}
      <StudentSidebar />

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        {/* Header */}
        <h1 className="text-2xl font-bold mb-6" style={{ color: '#111827' }}>Settings</h1>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors"
              style={{
                backgroundColor: activeTab === tab.id ? '#eef2ff' : 'transparent',
                color: activeTab === tab.id ? '#4f46e5' : '#6b7280',
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-2xl p-8 max-w-3xl" style={{ border: '1px solid #f3f4f6' }}>
          
          {/* ========== PROFILE TAB ========== */}
          {activeTab === 'profile' && (
            <div>
              <h2 className="text-lg font-semibold mb-1" style={{ color: '#111827' }}>Profile Information</h2>
              
              {/* Save Message */}
              {saveMessage && (
                <div className="mt-4 mb-4 p-3 rounded-xl text-sm"
                  style={{ 
                    backgroundColor: saveMessage.includes('success') ? '#ecfdf5' : '#fef2f2',
                    color: saveMessage.includes('success') ? '#059669' : '#dc2626',
                    border: `1px solid ${saveMessage.includes('success') ? '#a7f3d0' : '#fecaca'}`
                  }}
                >
                  {saveMessage}
                </div>
              )}
              
              {/* Photo */}
              <div className="flex items-center gap-4 mt-6 mb-8">
                <div className="w-16 h-16 rounded-full overflow-hidden" style={{ backgroundColor: '#e5e7eb' }}>
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.username || 'default'}`}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <button
                    onClick={handlePhotoChange}
                    className="px-4 py-2 rounded-xl text-sm font-medium border cursor-pointer transition-colors hover:bg-gray-50"
                    style={{ borderColor: '#e5e7eb', color: '#374151', backgroundColor: '#ffffff' }}
                  >
                    Change Photo
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".jpg,.jpeg,.png"
                    className="hidden"
                  />
                  <p className="text-xs mt-1.5" style={{ color: '#9ca3af' }}>JPG, PNG, Max 2MB.</p>
                </div>
              </div>

              {/* Form */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#111827' }}>Full Name</label>
                  <input
                    type="text"
                    value={profile.fullName}
                    onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                    style={{ border: '1px solid #e5e7eb', color: '#111827' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#111827' }}>Email</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                    style={{ border: '1px solid #e5e7eb', color: '#111827' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#111827' }}>Institution</label>
                  <input
                    type="text"
                    value={profile.institution}
                    onChange={(e) => setProfile({ ...profile, institution: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                    style={{ border: '1px solid #e5e7eb', color: '#111827' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#111827' }}>Department</label>
                  <input
                    type="text"
                    value={profile.department}
                    onChange={(e) => setProfile({ ...profile, department: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                    style={{ border: '1px solid #e5e7eb', color: '#111827' }}
                  />
                </div>
              </div>

              {/* Save Button */}
              <div className="flex justify-end mt-8">
                <button
                  onClick={handleProfileSave}
                  disabled={isSaving}
                  className="px-6 py-2.5 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors disabled:opacity-50"
                  style={{ backgroundColor: '#4f46e5', color: '#ffffff' }}
                >
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          )}

          {/* ========== PREFERENCES TAB ========== */}
          {activeTab === 'preferences' && (
            <div>
              <h2 className="text-lg font-semibold mb-1" style={{ color: '#111827' }}>App Preferences</h2>
              <p className="text-sm mb-6" style={{ color: '#6b7280' }}>Customize your study experience.</p>

              {/* Theme */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-3" style={{ color: '#111827' }}>Theme</label>
                <div className="flex items-center gap-3">
                  {(['light', 'dark', 'system'] as const).map((theme) => (
                    <button
                      key={theme}
                      onClick={() => setPreferences({ ...preferences, theme })}
                      className="px-5 py-2.5 rounded-xl text-sm font-medium border cursor-pointer transition-colors capitalize"
                      style={{
                        borderColor: preferences.theme === theme ? '#4f46e5' : '#e5e7eb',
                        backgroundColor: preferences.theme === theme ? '#eef2ff' : '#ffffff',
                        color: preferences.theme === theme ? '#4f46e5' : '#374151',
                      }}
                    >
                      {theme}
                    </button>
                  ))}
                </div>
              </div>

              {/* Language */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2" style={{ color: '#111827' }}>Language</label>
                <input
                  type="text"
                  value={preferences.language}
                  onChange={(e) => setPreferences({ ...preferences, language: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                  style={{ border: '1px solid #e5e7eb', color: '#111827' }}
                />
              </div>

              {/* Timezone */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2" style={{ color: '#111827' }}>Timezone</label>
                <input
                  type="text"
                  value={preferences.timezone}
                  onChange={(e) => setPreferences({ ...preferences, timezone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                  style={{ border: '1px solid #e5e7eb', color: '#111827' }}
                />
              </div>

              {/* Toggles */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#111827' }}>High Contrast Mode</p>
                    <p className="text-xs" style={{ color: '#6b7280' }}>Increase contrast for better readability</p>
                  </div>
                  <Toggle checked={preferences.highContrast} onChange={(v) => setPreferences({ ...preferences, highContrast: v })} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#111827' }}>Reduced Motion</p>
                    <p className="text-xs" style={{ color: '#6b7280' }}>Minimize animations throughout the app</p>
                  </div>
                  <Toggle checked={preferences.reducedMotion} onChange={(v) => setPreferences({ ...preferences, reducedMotion: v })} />
                </div>
              </div>
            </div>
          )}

          {/* ========== SECURITY TAB ========== */}
          {activeTab === 'security' && (
            <div>
              <h2 className="text-lg font-semibold mb-1" style={{ color: '#111827' }}>Password</h2>
              <p className="text-sm mb-6" style={{ color: '#6b7280' }}>Update your password to keep your account secure.</p>

              {/* Password Message */}
              {passwordMessage && (
                <div className="mb-4 p-3 rounded-xl text-sm"
                  style={{ 
                    backgroundColor: passwordMessage.includes('success') ? '#ecfdf5' : '#fef2f2',
                    color: passwordMessage.includes('success') ? '#059669' : '#dc2626',
                    border: `1px solid ${passwordMessage.includes('success') ? '#a7f3d0' : '#fecaca'}`
                  }}
                >
                  {passwordMessage}
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#111827' }}>Current Password</label>
                  <input
                    type="password"
                    value={passwords.current}
                    onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                    placeholder="Enter current password"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                    style={{ border: '1px solid #e5e7eb', color: '#111827' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#111827' }}>New Password</label>
                  <input
                    type="password"
                    value={passwords.new}
                    onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                    placeholder="Enter new password"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                    style={{ border: '1px solid #e5e7eb', color: '#111827' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#111827' }}>Confirm new password</label>
                  <input
                    type="password"
                    value={passwords.confirm}
                    onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                    placeholder="Confirm new password"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                    style={{ border: '1px solid #e5e7eb', color: '#111827' }}
                  />
                </div>
              </div>

              {/* Update Button */}
              <div className="flex justify-end mt-8">
                <button
                  onClick={handlePasswordChange}
                  disabled={isChangingPassword}
                  className="px-6 py-2.5 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors disabled:opacity-50"
                  style={{ backgroundColor: '#4f46e5', color: '#ffffff' }}
                >
                  {isChangingPassword ? 'Updating...' : 'Update Password'}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}