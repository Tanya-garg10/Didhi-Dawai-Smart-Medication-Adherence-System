// Supported languages and translations
export type Language = 'en' | 'hi' | 'ta' | 'te' | 'kn' | 'ml';

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.dashboard': 'Dashboard',
    'nav.patients': 'Patients',
    'nav.alerts': 'Alerts',
    'nav.analytics': 'Analytics',
    'nav.reports': 'Reports',
    'nav.gamification': 'Achievements',
    'nav.settings': 'Settings',
    'nav.addPatient': 'Add Patient',
    
    // Dashboard
    'dashboard.title': 'Dashboard',
    'dashboard.welcome': 'Welcome back! Here\'s your adherence overview.',
    'dashboard.totalPatients': 'Total Patients',
    'dashboard.averageAdherence': 'Average Adherence',
    'dashboard.activeAlerts': 'Active Alerts',
    'dashboard.riskPatients': 'High-Risk Patients',
    'dashboard.weeklyTrend': 'Weekly Adherence Trend',
    'dashboard.recentActivity': 'Recent Activity',
    
    // Alerts
    'alert.missedDose': 'Missed Dose',
    'alert.streakBroken': 'Streak Broken',
    'alert.treatmentComplete': 'Treatment Complete',
    'alert.highRiskDetected': 'High-Risk Pattern Detected',
    'alert.familyNotified': 'Family Notified',
    'alert.voiceReminderSent': 'Voice Reminder Sent',
    
    // Gamification
    'gamification.achievements': 'Achievements',
    'gamification.streak': 'Streak',
    'gamification.days': 'Days',
    'gamification.points': 'Points',
    'gamification.badge': 'Badge',
    'gamification.milestone7': '7-Day Streak',
    'gamification.milestone14': '14-Day Streak',
    'gamification.milestone30': '30-Day Streak',
    'gamification.milestone60': '60-Day Streak',
    'gamification.milestone90': '90-Day Streak',
    'gamification.speedDemon': 'Speed Demon',
    'gamification.perfectWeek': 'Perfect Week',
    'gamification.leaderboard': 'Leaderboard',
    
    // Reports
    'report.weeklyReport': 'Weekly Report',
    'report.monthlyReport': 'Monthly Report',
    'report.adherencePercentage': 'Adherence Percentage',
    'report.missedDoses': 'Missed Doses',
    'report.improvementTrend': 'Improvement Trend',
    'report.recommendation': 'Recommendation',
    'report.generated': 'Report Generated',
    
    // Family
    'family.familyContact': 'Family Contact',
    'family.notifyFamily': 'Notify Family',
    'family.familyNotification': 'Family Notification Sent',
    'family.missedDoseAlert': 'Dose missed at {time}',
    'family.weeklyAdherence': 'Weekly Adherence: {percentage}%',
    'family.encouragement': 'Send Encouragement',
    
    // Voice & SMS
    'voice.confirmDose': 'Press 1 to confirm dose',
    'voice.pressAgain': 'Press again or say yes',
    'voice.doseConfirmed': 'Dose confirmed',
    'voice.callBack': 'We will call you back soon',
    'voice.smsFallback': 'Reply with YES to confirm',
    
    // Risk Prediction
    'risk.highRisk': 'High Risk',
    'risk.mediumRisk': 'Medium Risk',
    'risk.lowRisk': 'Low Risk',
    'risk.pattern': 'Pattern Detected',
    'risk.timeOfDay': 'Often misses doses at {time}',
    'risk.dayOfWeek': 'Often misses doses on {day}',
    'risk.intervention': 'Recommended Intervention',
    
    // Common
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.close': 'Close',
    'common.confirm': 'Confirm',
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
  },
  
  hi: {
    // Navigation
    'nav.dashboard': 'डैशबोर्ड',
    'nav.patients': 'रोगी',
    'nav.alerts': 'सतर्कता',
    'nav.analytics': 'विश्लेषण',
    'nav.reports': 'रिपोर्ट',
    'nav.gamification': 'उपलब्धियां',
    'nav.settings': 'सेटिंग्स',
    'nav.addPatient': 'रोगी जोड़ें',
    
    // Dashboard
    'dashboard.title': 'डैशबोर्ड',
    'dashboard.welcome': 'स्वागत है! यहाँ आपका पालन अवलोकन है।',
    'dashboard.totalPatients': 'कुल रोगी',
    'dashboard.averageAdherence': 'औसत पालन',
    'dashboard.activeAlerts': 'सक्रिय सतर्कताएं',
    'dashboard.riskPatients': 'उच्च जोखिम रोगी',
    'dashboard.weeklyTrend': 'साप्ताहिक पालन प्रवृत्ति',
    'dashboard.recentActivity': 'हाल की गतिविधि',
    
    // Alerts
    'alert.missedDose': 'छूटी हुई खुराक',
    'alert.streakBroken': 'स्ट्रीक टूट गई',
    'alert.treatmentComplete': 'उपचार पूर्ण',
    'alert.highRiskDetected': 'उच्च जोखिम पैटर्न का पता चला',
    'alert.familyNotified': 'परिवार को सूचित किया गया',
    'alert.voiceReminderSent': 'आवाज अनुस्मारक भेजा गया',
    
    // Gamification
    'gamification.achievements': 'उपलब्धियां',
    'gamification.streak': 'स्ट्रीक',
    'gamification.days': 'दिन',
    'gamification.points': 'अंक',
    'gamification.badge': 'बैज',
    'gamification.milestone7': '7 दिन की स्ट्रीक',
    'gamification.milestone14': '14 दिन की स्ट्रीक',
    'gamification.milestone30': '30 दिन की स्ट्रीक',
    'gamification.milestone60': '60 दिन की स्ट्रीक',
    'gamification.milestone90': '90 दिन की स्ट्रीक',
    'gamification.speedDemon': 'स्पीड डेमन',
    'gamification.perfectWeek': 'परफेक्ट सप्ताह',
    'gamification.leaderboard': 'लीडरबोर्ड',
    
    // Reports
    'report.weeklyReport': 'साप्ताहिक रिपोर्ट',
    'report.monthlyReport': 'मासिक रिपोर्ट',
    'report.adherencePercentage': 'पालन प्रतिशत',
    'report.missedDoses': 'छूटी हुई खुराकें',
    'report.improvementTrend': 'सुधार प्रवृत्ति',
    'report.recommendation': 'सुझाव',
    'report.generated': 'रिपोर्ट तैयार की गई',
    
    // Family
    'family.familyContact': 'परिवार संपर्क',
    'family.notifyFamily': 'परिवार को सूचित करें',
    'family.familyNotification': 'परिवार को सूचना भेजी गई',
    'family.missedDoseAlert': '{time} पर खुराक छूट गई',
    'family.weeklyAdherence': 'साप्ताहिक पालन: {percentage}%',
    'family.encouragement': 'प्रोत्साहन भेजें',
    
    // Voice & SMS
    'voice.confirmDose': 'खुराक की पुष्टि के लिए 1 दबाएं',
    'voice.pressAgain': 'फिर से दबाएं या हां कहें',
    'voice.doseConfirmed': 'खुराक की पुष्टि की गई',
    'voice.callBack': 'हम जल्द ही आपको वापस कॉल करेंगे',
    'voice.smsFallback': 'पुष्टि करने के लिए हां से उत्तर दें',
    
    // Risk Prediction
    'risk.highRisk': 'उच्च जोखिम',
    'risk.mediumRisk': 'मध्यम जोखिम',
    'risk.lowRisk': 'कम जोखिम',
    'risk.pattern': 'पैटर्न का पता चला',
    'risk.timeOfDay': 'अक्सर {time} पर खुराक छोड़ता है',
    'risk.dayOfWeek': 'अक्सर {day} को खुराक छोड़ता है',
    'risk.intervention': 'अनुशंसित हस्तक्षेप',
    
    // Common
    'common.save': 'सहेजें',
    'common.cancel': 'रद्द करें',
    'common.edit': 'संपादित करें',
    'common.delete': 'हटाएं',
    'common.close': 'बंद करें',
    'common.confirm': 'पुष्टि करें',
    'common.loading': 'लोड हो रहा है...',
    'common.error': 'त्रुटि',
    'common.success': 'सफल',
  },
  
  ta: {
    'nav.dashboard': 'டாஷ்போர்டு',
    'nav.patients': 'நோயாளிகள்',
    'dashboard.title': 'டாஷ்போர்டு',
    'dashboard.welcome': 'வரவேற்கிறோம்! இது உங்கள் கவனிப்பு கண்ணோட்டம்.',
    'common.save': 'சேமிக்கவும்',
  },
  
  te: {
    'nav.dashboard': 'డ్యాష్‌బోర్డ్',
    'nav.patients': 'రోగులు',
    'dashboard.title': 'డ్యాష్‌బోర్డ్',
    'dashboard.welcome': 'స్వాగతం! ఇది మీ సంధారణ అవలోకనం.',
    'common.save': 'సేవ్ చేయి',
  },
  
  kn: {
    'nav.dashboard': 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    'nav.patients': 'ರೋಗಿಗಳು',
    'dashboard.title': 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    'dashboard.welcome': 'ಸ್ವಾಗತ! ಇದು ನಿಮ್ಮ ಬದ್ಧತೆ ಅವಲೋಕನವಾಗಿದೆ.',
    'common.save': 'ಉಳಿಸಿ',
  },
  
  ml: {
    'nav.dashboard': 'ഡാഷ്‌ബോര്‍ഡ്',
    'nav.patients': 'രോഗികള്‍',
    'dashboard.title': 'ഡാഷ്‌ബോര്‍ഡ്',
    'dashboard.welcome': 'സ്വാഗതം! ഇതാണ് നിങ്ങളുടെ പാലിക്കൽ അവലോകനം.',
    'common.save': 'സംരക്ഷിക്കുക',
  },
};

// Language context
export const defaultLanguage: Language = 'en';

export function t(key: string, language: Language = defaultLanguage, params?: Record<string, string>): string {
  let text = translations[language]?.[key] || translations[defaultLanguage][key] || key;
  
  if (params) {
    Object.entries(params).forEach(([paramKey, paramValue]) => {
      text = text.replace(`{${paramKey}}`, paramValue);
    });
  }
  
  return text;
}
