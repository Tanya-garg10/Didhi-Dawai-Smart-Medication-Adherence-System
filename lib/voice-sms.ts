import { Patient } from '@/lib/mock-data';

export type CommunicationChannel = 'voice' | 'sms' | 'app';

export interface VoiceReminder {
  id: string;
  patientId: string;
  phoneNumber: string;
  medicineTime: string;
  language: 'en' | 'hi' | 'local';
  status: 'pending' | 'calling' | 'completed' | 'failed';
  callDuration?: number;
  doseConfirmed?: boolean;
  attemptedAt: Date;
  completedAt?: Date;
}

export interface SMSReminder {
  id: string;
  patientId: string;
  phoneNumber: string;
  medicineTime: string;
  message: string;
  language: 'en' | 'hi' | 'local';
  status: 'pending' | 'sent' | 'failed';
  sentAt: Date;
  responseReceived?: boolean;
  response?: string;
}

export interface IVRResponse {
  patientId: string;
  callId: string;
  timestamp: Date;
  durationSeconds: number;
  keyPressSequence: string;
  confirmed: boolean;
  language: string;
}

/**
 * Generate voice call reminder for patient
 */
export function createVoiceReminder(
  patient: Patient,
  language: 'en' | 'hi' | 'local' = 'hi'
): VoiceReminder {
  return {
    id: `voice_${Date.now()}`,
    patientId: patient.id,
    phoneNumber: patient.phone,
    medicineTime: patient.medicineTime,
    language,
    status: 'pending',
    attemptedAt: new Date(),
  };
}

/**
 * Generate voice call script based on language
 */
export function getVoiceCallScript(language: 'en' | 'hi' | 'local'): string {
  const scripts = {
    en: `
Hello ${/* patient name */}. This is a reminder from Didhi-Dawai health system.
It's time to take your medication.
If you have taken the dose, press 1.
If you need more time, press 2.
If you want to speak to an ASHA worker, press 3.
    `,
    hi: `
नमस्ते। यह दिहिड़ी दवाई स्वास्थ्य प्रणाली की ओर से एक अनुस्मारक है।
अपनी दवा लेने का समय हो गया है।
यदि आपने दवा ले ली है, तो 1 दबाएं।
यदि आपको अधिक समय चाहिए, तो 2 दबाएं।
यदि आप किसी ASHA कार्यकर्ता से बात करना चाहते हैं, तो 3 दबाएं।
    `,
    local: `
[Message in local language]
Press 1 to confirm dose taken.
Press 2 for more time.
Press 3 to speak with health worker.
    `,
  };

  return scripts[language] || scripts.en;
}

/**
 * Process IVR response from patient
 */
export function processIVRResponse(
  reminder: VoiceReminder,
  keyPress: string
): IVRResponse {
  const confirmed = keyPress === '1';

  return {
    patientId: reminder.patientId,
    callId: reminder.id,
    timestamp: new Date(),
    durationSeconds: Math.floor(Math.random() * 300) + 30, // 30-330 seconds
    keyPressSequence: keyPress,
    confirmed,
    language: reminder.language,
  };
}

/**
 * Generate SMS reminder message
 */
export function createSMSReminder(
  patient: Patient,
  language: 'en' | 'hi' | 'local' = 'hi'
): SMSReminder {
  const messages = {
    en: `Hello ${patient.name}. Time to take your ${patient.condition} medicine at ${patient.medicineTime}. Reply YES to confirm. - Didhi-Dawai`,
    hi: `नमस्ते ${patient.name}। ${patient.medicineTime} पर अपनी दवा लेने का समय है। पुष्टि के लिए हां भेजें। - दिहिड़ी दवाई`,
    local: `Reminder: Time for your medicine at ${patient.medicineTime}. Reply YES to confirm.`,
  };

  return {
    id: `sms_${Date.now()}`,
    patientId: patient.id,
    phoneNumber: patient.phone,
    medicineTime: patient.medicineTime,
    message: messages[language] || messages.en,
    language,
    status: 'pending',
    sentAt: new Date(),
  };
}

/**
 * Process SMS response from patient
 */
export function processSMSResponse(
  reminder: SMSReminder,
  response: string
): { confirmed: boolean; message: string } {
  const isConfirmation = ['yes', 'yeah', 'yup', '1', 'taken', 'done'].some(
    word => response.toLowerCase().includes(word)
  );

  const confirmationMessages = {
    en: 'Great! Your dose has been confirmed. Stay healthy!',
    hi: 'बढ़िया! आपकी खुराक की पुष्टि हो गई है। स्वस्थ रहें!',
    local: 'Thank you for confirming your dose.',
  };

  const declineMessages = {
    en: 'Please make sure to take your medicine soon. Reply again when you take it.',
    hi: 'कृपया जल्द ही अपनी दवा लेना सुनिश्चित करें। इसे लेने के बाद फिर से उत्तर दें।',
    local: 'Please remember to take your medicine.',
  };

  return {
    confirmed: isConfirmation,
    message: isConfirmation 
      ? confirmationMessages[reminder.language] || confirmationMessages.en
      : declineMessages[reminder.language] || declineMessages.en,
  };
}

/**
 * Create multi-channel reminder (voice + SMS fallback)
 */
export function createMultiChannelReminder(patient: Patient) {
  return {
    voice: createVoiceReminder(patient, 'hi'),
    sms: createSMSReminder(patient, 'hi'),
    appNotification: {
      title: `Time for your ${patient.condition} medicine`,
      body: `Take your dose at ${patient.medicineTime}`,
      actionUrl: `/patients/${patient.id}?confirmDose=true`,
    },
  };
}

/**
 * Schedule voice reminders for a patient
 */
export function scheduleVoiceReminders(patient: Patient): VoiceReminder[] {
  const reminders: VoiceReminder[] = [];
  const [hours, minutes] = patient.medicineTime.split(':').map(Number);

  for (let dose = 0; dose < patient.dosesPerDay; dose++) {
    const reminderTime = new Date();
    reminderTime.setHours(hours + dose * 12, minutes, 0);

    reminders.push({
      id: `voice_${Date.now()}_${dose}`,
      patientId: patient.id,
      phoneNumber: patient.phone,
      medicineTime: patient.medicineTime,
      language: 'hi',
      status: 'pending',
      attemptedAt: reminderTime,
    });
  }

  return reminders;
}

/**
 * Get communication channel effectiveness metrics
 */
export function getChannelEffectiveness() {
  return {
    voice: {
      confirmationRate: 85,
      averageCallDuration: 45,
      reachability: 92,
    },
    sms: {
      confirmationRate: 72,
      responseTime: '15-30 minutes',
      reachability: 95,
    },
    app: {
      confirmationRate: 68,
      usageRate: 58,
      reachability: 65,
    },
  };
}
