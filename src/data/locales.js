export const LOCALE_VARIANTS = {
  'employment-contract': {
    parent: { id: 'employment-contract', name: 'Employment Contract' },
    variants: [
      { id: 'employment-contract-uae-difc', locale: 'UAE — DIFC', flag: '🇦🇪', jurisdiction: 'Dubai International Financial Centre' },
      { id: 'employment-contract-uae-mainland', locale: 'UAE — Mainland', flag: '🇦🇪', jurisdiction: 'UAE Federal Labour Law' },
      { id: 'employment-contract-ksa', locale: 'Saudi Arabia', flag: '🇸🇦', jurisdiction: 'KSA Labour Law' },
      { id: 'employment-contract-india', locale: 'India', flag: '🇮🇳', jurisdiction: 'Indian Labour Code 2020' },
      { id: 'employment-contract-us-ca', locale: 'US — California', flag: '🇺🇸', jurisdiction: 'California Labor Code' },
      { id: 'employment-contract-us-ny', locale: 'US — New York', flag: '🇺🇸', jurisdiction: 'New York Labor Law' },
      { id: 'employment-contract-uk', locale: 'United Kingdom', flag: '🇬🇧', jurisdiction: 'Employment Rights Act 1996' },
    ],
  },
  'uae-tenancy-contract': {
    parent: { id: 'uae-tenancy-contract', name: 'Tenancy Contract' },
    variants: [
      { id: 'uae-tenancy-contract', locale: 'UAE — Dubai', flag: '🇦🇪', jurisdiction: 'RERA / Ejari' },
      { id: 'tenancy-contract-abu-dhabi', locale: 'UAE — Abu Dhabi', flag: '🇦🇪', jurisdiction: 'Tawtheeq' },
      { id: 'tenancy-contract-ksa', locale: 'Saudi Arabia', flag: '🇸🇦', jurisdiction: 'Ejar Platform' },
      { id: 'tenancy-contract-bahrain', locale: 'Bahrain', flag: '🇧🇭', jurisdiction: 'Bahrain Tenancy Law' },
    ],
  },
  'privacy-policy': {
    parent: { id: 'privacy-policy', name: 'Privacy Policy' },
    variants: [
      { id: 'privacy-policy-gdpr', locale: 'EU — GDPR', flag: '🇪🇺', jurisdiction: 'General Data Protection Regulation' },
      { id: 'privacy-policy-ccpa', locale: 'US — CCPA', flag: '🇺🇸', jurisdiction: 'California Consumer Privacy Act' },
      { id: 'privacy-policy-uae-pdpl', locale: 'UAE — PDPL', flag: '🇦🇪', jurisdiction: 'UAE Personal Data Protection Law' },
      { id: 'privacy-policy-ksa-pdpl', locale: 'Saudi Arabia', flag: '🇸🇦', jurisdiction: 'KSA Personal Data Protection Law' },
      { id: 'privacy-policy-uk', locale: 'UK — DPA', flag: '🇬🇧', jurisdiction: 'UK Data Protection Act 2018' },
    ],
  },
  'vat-registration': {
    parent: { id: 'vat-registration', name: 'VAT / Tax Registration' },
    variants: [
      { id: 'vat-registration-uae', locale: 'UAE — FTA', flag: '🇦🇪', jurisdiction: 'Federal Tax Authority VAT' },
      { id: 'vat-registration-ksa', locale: 'Saudi Arabia — ZATCA', flag: '🇸🇦', jurisdiction: 'Zakat, Tax and Customs Authority' },
      { id: 'vat-registration-bahrain', locale: 'Bahrain — NBR', flag: '🇧🇭', jurisdiction: 'National Bureau for Revenue' },
      { id: 'gst-registration-india', locale: 'India — GST', flag: '🇮🇳', jurisdiction: 'Goods and Services Tax' },
      { id: 'vat-registration-uk', locale: 'UK — HMRC', flag: '🇬🇧', jurisdiction: 'HM Revenue & Customs' },
    ],
  },
  'trade-license-advisor': {
    parent: { id: 'trade-license-advisor', name: 'Trade License / Business Setup' },
    variants: [
      { id: 'trade-license-dubai-mainland', locale: 'Dubai — DED', flag: '🇦🇪', jurisdiction: 'Department of Economic Development' },
      { id: 'trade-license-dubai-freezone', locale: 'Dubai — Free Zone', flag: '🇦🇪', jurisdiction: 'DMCC / DAFZA / JAFZA' },
      { id: 'trade-license-abu-dhabi', locale: 'Abu Dhabi — ADDED', flag: '🇦🇪', jurisdiction: 'Abu Dhabi Dept of Economic Development' },
      { id: 'commercial-registration-ksa', locale: 'Saudi Arabia', flag: '🇸🇦', jurisdiction: 'Ministry of Commerce — CR' },
      { id: 'company-formation-uk', locale: 'United Kingdom', flag: '🇬🇧', jurisdiction: 'Companies House' },
      { id: 'llc-formation-us-de', locale: 'US — Delaware', flag: '🇺🇸', jurisdiction: 'Delaware Division of Corporations' },
    ],
  },
};

export function getLocaleGroup(skillId) {
  for (const [, group] of Object.entries(LOCALE_VARIANTS)) {
    if (group.parent.id === skillId || group.variants.some(v => v.id === skillId)) {
      return group;
    }
  }
  return null;
}
