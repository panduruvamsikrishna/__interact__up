/**
 * Configurable External Application Links
 * Replace `null` with your real Google Form or registration URLs when ready.
 */
export interface ExternalApplicationConfig {
  immersionCohortFormUrl: string | null;
  speakBoothSlotFormUrl: string | null;
  circleMatchProfileFormUrl: string | null;
  chapterLeadApplicationUrl: string | null;
  startupLaunchPitchUrl: string | null;
  partnerInquiryFormUrl: string | null;
  whatsappGroupUrl: string | null;
}

export const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfjSAMegTbiHpwmWALfiBoP6G6G1Sr4wfURRtGFAVpu1MxLnA/viewform?usp=publish-editor';

export const WHATSAPP_GROUP_URL =
  'https://chat.whatsapp.com/LOxP15dVft0JHKyGp3KCZ1?s=cl&p=a&iam=2';

export const EXTERNAL_APPLICATION_LINKS: ExternalApplicationConfig = {
  immersionCohortFormUrl: GOOGLE_FORM_URL,
  speakBoothSlotFormUrl: GOOGLE_FORM_URL,
  circleMatchProfileFormUrl: GOOGLE_FORM_URL,
  chapterLeadApplicationUrl: GOOGLE_FORM_URL,
  startupLaunchPitchUrl: GOOGLE_FORM_URL,
  partnerInquiryFormUrl: GOOGLE_FORM_URL,
  whatsappGroupUrl: WHATSAPP_GROUP_URL,
};
