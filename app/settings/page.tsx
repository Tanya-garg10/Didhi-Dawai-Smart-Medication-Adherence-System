'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { translations, type Language } from '@/lib/i18n';

export default function SettingsPage() {
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState('light');
  const [notifications, setNotifications] = useState(true);

  const languageNames: Record<Language, string> = {
    en: 'English',
    hi: 'हिंदी (Hindi)',
    ta: 'தமிழ் (Tamil)',
    te: 'తెలుగు (Telugu)',
    kn: 'ಕನ್ನಡ (Kannada)',
    ml: 'മലയാളം (Malayalam)',
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Customize your app experience</p>
      </div>

      {/* Language Settings */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Language & Localization</h2>
        <div className="space-y-3">
          {(Object.keys(languageNames) as Language[]).map(lang => (
            <label key={lang} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
              <input
                type="radio"
                name="language"
                value={lang}
                checked={language === lang}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-gray-900 font-medium">{languageNames[lang]}</span>
              {lang === language && <span className="ml-auto text-green-600 font-semibold">Selected</span>}
            </label>
          ))}
        </div>
        <p className="text-sm text-gray-600 mt-4">
          Select your preferred language. The app interface, reminders, and all communications will be in your chosen language.
        </p>
      </Card>

      {/* Notification Settings */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h2>
        <div className="space-y-4">
          <label className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <div>
              <span className="text-gray-900 font-medium block">Enable All Notifications</span>
              <span className="text-sm text-gray-600">Receive reminders, alerts, and updates</span>
            </div>
          </label>

          {notifications && (
            <div className="ml-7 space-y-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm text-gray-700">Dose Reminders</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm text-gray-700">Missed Dose Alerts</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm text-gray-700">Family Messages</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm text-gray-700">Achievement Badges</span>
              </label>
            </div>
          )}
        </div>
      </Card>

      {/* Theme Settings */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Theme</h2>
        <div className="space-y-3">
          {[
            { value: 'light', label: 'Light Mode', description: 'Easy on the eyes during the day' },
            { value: 'dark', label: 'Dark Mode', description: 'Comfortable for evening use' },
            { value: 'auto', label: 'Auto (System)', description: 'Follow your device settings' },
          ].map(option => (
            <label key={option.value} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
              <input
                type="radio"
                name="theme"
                value={option.value}
                checked={theme === option.value}
                onChange={(e) => setTheme(e.target.value)}
                className="w-4 h-4 text-blue-600"
              />
              <div>
                <span className="text-gray-900 font-medium block">{option.label}</span>
                <span className="text-sm text-gray-600">{option.description}</span>
              </div>
            </label>
          ))}
        </div>
      </Card>

      {/* Voice & SMS Settings */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Voice & SMS Reminders</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">Reminder Channels</label>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-gray-700">App Notifications</span>
              </label>
              <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-gray-700">SMS Reminders (₹2/month)</span>
              </label>
              <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-gray-700">Voice Calls (₹5/month)</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">Preferred Language for Voice/SMS</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>हिंदी (Hindi)</option>
              <option>English</option>
              <option>Tamil</option>
              <option>Telugu</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Save Button */}
      <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors">
        Save Settings
      </button>
    </div>
  );
}
