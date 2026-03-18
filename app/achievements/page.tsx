'use client';

import { useState } from 'react';
import { mockPatients, mockDoses } from '@/lib/mock-data';
import { calculateLeaderboard, calculateGamificationProfile, allBadges } from '@/lib/gamification';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function AchievementsPage() {
  const [selectedTab, setSelectedTab] = useState<'badges' | 'leaderboard' | 'challenges'>('badges');

  // Get first patient for demo (in real app, would be current user)
  const currentPatient = mockPatients[0];
  const profile = calculateGamificationProfile(currentPatient, mockDoses);
  const leaderboard = calculateLeaderboard(mockPatients, mockDoses);

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Achievements</h1>
        <p className="text-gray-600 mt-1">Track your progress and earn badges</p>
      </div>

      {/* Player Stats */}
      <Card className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 border-blue-200">
        <div className="grid grid-cols-4 gap-4">
          <div>
            <p className="text-gray-600 text-sm">Total Points</p>
            <p className="text-3xl font-bold text-blue-600">{profile.totalPoints}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Current Streak</p>
            <p className="text-3xl font-bold text-green-600">{profile.currentStreak} 🔥</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Badges Earned</p>
            <p className="text-3xl font-bold text-purple-600">{profile.badges.length}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Rank</p>
            <p className="text-3xl font-bold text-yellow-600">#{profile.rank || 1}</p>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-4">
          {(['badges', 'leaderboard', 'challenges'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`pb-4 px-2 font-medium border-b-2 transition-colors ${
                selectedTab === tab
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Badges Tab */}
      {selectedTab === 'badges' && (
        <div className="space-y-6">
          {/* Unlocked Badges */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Unlocked Badges</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {profile.badges.map(badge => (
                <Card key={badge.id} className="p-4 text-center hover:shadow-lg transition-shadow">
                  <div className="text-4xl mb-2">{badge.icon}</div>
                  <h3 className="font-semibold text-gray-900">{badge.name}</h3>
                  <p className="text-xs text-gray-600 mt-1">{badge.description}</p>
                  {badge.unlockedAt && (
                    <p className="text-xs text-green-600 mt-2">Unlocked: {badge.unlockedAt.toLocaleDateString()}</p>
                  )}
                </Card>
              ))}
            </div>
          </div>

          {/* Locked Badges */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Available Badges</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Object.values(allBadges)
                .filter(badge => !profile.badges.find(b => b.id === badge.id))
                .map(badge => (
                  <Card key={badge.id} className="p-4 text-center opacity-60 hover:opacity-100 transition-opacity">
                    <div className="text-4xl mb-2 grayscale">{badge.icon}</div>
                    <h3 className="font-semibold text-gray-600">{badge.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">{badge.requirement}</p>
                  </Card>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Leaderboard Tab */}
      {selectedTab === 'leaderboard' && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Performers</h2>
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Rank</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Patient</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Points</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Streak</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Badges</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {leaderboard.map((profile, index) => {
                    const patient = mockPatients.find(p => p.id === profile.patientId);
                    const isCurrentUser = patient?.id === currentPatient.id;
                    return (
                      <tr key={profile.patientId} className={isCurrentUser ? 'bg-blue-50' : ''}>
                        <td className="px-6 py-4 text-sm font-bold text-gray-900">{index + 1}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{patient?.name}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-blue-600">{profile.totalPoints}</td>
                        <td className="px-6 py-4 text-sm text-green-600 font-semibold">{profile.currentStreak}🔥</td>
                        <td className="px-6 py-4 text-sm">{profile.badges.length}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {/* Challenges Tab */}
      {selectedTab === 'challenges' && (
        <div className="space-y-4">
          <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">March Medication Marathon</h3>
            <p className="text-gray-600 mb-4">Maintain 100% adherence throughout March to earn 500 bonus points!</p>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">Progress: 75%</span>
                <span className="text-sm text-gray-600">23/31 days</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Weekly Speed Challenge</h3>
            <p className="text-gray-600 mb-4">Confirm 5 doses within 15 minutes of reminder to earn Speed Demon badge</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">2/5 completed</span>
              <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
