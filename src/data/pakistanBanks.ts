export interface DebitCardLimitRow {
  cardTier: string;
  network: string;
  singleTxAtmLimit: string;
  dailyAtmLimit: string;
  dailyPosEcommerceLimit: string;
  dailyTransferLimit: string;
}

export interface AtmFeeRow {
  service: string;
  charge: string;
  note: string;
}

export interface BankFaq {
  q: string;
  a: string;
}

export interface PakistanBankProfile {
  slug: "meezan-bank" | "hbl" | "bank-al-habib" | "ubl";
  shortName: string;
  fullName: string;
  bankingModel: string;
  logo: string;
  officialDomain: string;
  officialWebsiteUrl: string;
  officialCardsUrl: string;
  officialSocLabel: string;
  verifiedPeriod: string;
  branchesCount: string;
  atmsCount: string;
  coverageHighlight: string;
  helplineDisplay: string;
  helplineDial: string;
  secondaryHelpline?: string;
  mobileAppName: string;
  onUsWithdrawalFee: string;
  offUs1LinkFee: string;
  offUsBalanceInquiryFee: string;
  receiptFeeNote: string;
  minDailyAtmLimit: string;
  maxDailyAtmLimit: string;
  cdmAvailable: boolean;
  cdmSummary: string;
  biometricAtmSummary: string;
  activationSteps: string[];
  cardCapturePolicy: string;
  cardTiers: DebitCardLimitRow[];
  feeSchedule: AtmFeeRow[];
  faqs: BankFaq[];
}

export const PAKISTAN_BANK_PROFILES: PakistanBankProfile[] = [
  {
    slug: "meezan-bank",
    shortName: "Meezan Bank",
    fullName: "Meezan Bank Limited",
    bankingModel: "Full-Fledged Islamic Bank",
    logo: "/images/banks/bank_meezan.jpg",
    officialDomain: "meezanbank.com",
    officialWebsiteUrl: "https://www.meezanbank.com/",
    officialCardsUrl: "https://www.meezanbank.com/visa-debit-card/",
    officialSocLabel: "Meezan Bank Schedule of Service Charges (Jul–Dec 2026)",
    verifiedPeriod: "December 2026",
    branchesCount: "1,200+ branches",
    atmsCount: "1,376+ ATMs & CDMs",
    coverageHighlight: "380+ cities across Pakistan (VIS AAA/A-1+ rated)",
    helplineDisplay: "021-111-331-331",
    helplineDial: "021111331331",
    secondaryHelpline: "021-111-331-332",
    mobileAppName: "Meezan Mobile App",
    onUsWithdrawalFee: "Free (Rs. 0)",
    offUs1LinkFee: "Rs. 35 / transaction",
    offUsBalanceInquiryFee: "Rs. 5 / inquiry",
    receiptFeeNote: "Rs. 23.44 applies only on non-1LINK domestic switches",
    minDailyAtmLimit: "Rs. 50,000",
    maxDailyAtmLimit: "Rs. 700,000",
    cdmAvailable: true,
    cdmSummary:
      "24/7 Cash Deposit Machines (CDMs) at major branches accepting Rs. 500, Rs. 1,000, and Rs. 5,000 notes with cardless CNIC deposit and instant credit.",
    biometricAtmSummary:
      "NADRA biometric thumb-verification terminals deployed across branch lobbies alongside NFC Tap & Go card support.",
    activationSteps: [
      "Call Meezan 24/7 Phone Banking at (+92-21) 111-331-331 or 111-331-332 from your registered mobile number, or open Card Management in the Meezan Mobile App.",
      "Verify your identity details to activate the debit card and generate your 4-digit ATM/POS PIN.",
      "To change an existing PIN later, insert your card at any Meezan Bank ATM and select the PIN Change option.",
    ],
    cardCapturePolicy:
      "Entering an incorrect ATM PIN 3 consecutive times automatically deactivates your Meezan debit card. Meezan ATMs are also programmed to capture any card left uncollected in the slot after a transaction — block or reactivate immediately via Meezan Mobile App or 021-111-331-331.",
    cardTiers: [
      {
        cardTier: "Meezan PayPak Debit Card",
        network: "PayPak (Domestic)",
        singleTxAtmLimit: "Rs. 50,000",
        dailyAtmLimit: "Rs. 50,000",
        dailyPosEcommerceLimit: "Rs. 50,000 (POS/NFC)",
        dailyTransferLimit: "Rs. 100,000 (ATM) · Rs. 250,000 (App)",
      },
      {
        cardTier: "Meezan Visa Silver / Women First",
        network: "Visa",
        singleTxAtmLimit: "Rs. 200,000 (Meezan) · Rs. 50,000 (Other ATM)",
        dailyAtmLimit: "Rs. 200,000",
        dailyPosEcommerceLimit: "Rs. 500,000",
        dailyTransferLimit: "Rs. 1,000,000",
      },
      {
        cardTier: "Meezan Visa Gold Debit Card",
        network: "Visa",
        singleTxAtmLimit: "Rs. 200,000 (Meezan) · Rs. 50,000 (Other ATM)",
        dailyAtmLimit: "Rs. 250,000",
        dailyPosEcommerceLimit: "Rs. 750,000",
        dailyTransferLimit: "Rs. 1,500,000",
      },
      {
        cardTier: "Meezan Titanium Debit Card",
        network: "Mastercard",
        singleTxAtmLimit: "Rs. 200,000 (Meezan) · Rs. 50,000 (Other ATM)",
        dailyAtmLimit: "Rs. 300,000",
        dailyPosEcommerceLimit: "Rs. 750,000",
        dailyTransferLimit: "Rs. 2,000,000",
      },
      {
        cardTier: "Meezan Visa Platinum Debit Card",
        network: "Visa",
        singleTxAtmLimit: "Rs. 200,000 (Meezan) · Rs. 50,000 (Other ATM)",
        dailyAtmLimit: "Rs. 400,000",
        dailyPosEcommerceLimit: "Rs. 1,000,000",
        dailyTransferLimit: "Rs. 1,000,000 (ATM) · Rs. 2,500,000 (App/Raast)",
      },
      {
        cardTier: "Meezan World Debit Card",
        network: "Mastercard",
        singleTxAtmLimit: "Rs. 100,000 (Meezan) · Rs. 50,000 (Other ATM)",
        dailyAtmLimit: "Rs. 500,000",
        dailyPosEcommerceLimit: "Rs. 3,000,000",
        dailyTransferLimit: "Rs. 3,000,000 (IBFT/Raast) · Rs. 5,000,000 (Own)",
      },
      {
        cardTier: "Meezan Visa Infinite Debit Card",
        network: "Visa",
        singleTxAtmLimit: "Rs. 200,000 (Meezan & Other ATM)",
        dailyAtmLimit: "Rs. 700,000",
        dailyPosEcommerceLimit: "Rs. 5,000,000",
        dailyTransferLimit: "Rs. 5,000,000",
      },
    ],
    feeSchedule: [
      {
        service: "Cash Withdrawal at Meezan Bank ATM (On-Us)",
        charge: "Free",
        note: "Zero withdrawal charge across 1,376+ Meezan ATMs nationwide",
      },
      {
        service: "Cash Withdrawal at Other Bank 1LINK ATM",
        charge: "Rs. 35 per transaction",
        note: "Published on Meezan Visa, Titanium, Platinum & World 2026 fee tables",
      },
      {
        service: "Cash Withdrawal on Other Domestic Switches",
        charge: "Rs. 23.44 per transaction",
        note: "Applies only to non-1LINK switch transactions",
      },
      {
        service: "Balance Inquiry on 1LINK / MNET ATM",
        charge: "Rs. 5 per inquiry",
        note: "Check balance free inside Meezan Mobile App before using off-us ATMs",
      },
      {
        service: "International ATM Cash Withdrawal",
        charge: "4% or Rs. 600 (whichever is higher)",
        note: "International ATM balance inquiry: Rs. 300 per inquiry",
      },
      {
        service: "Local POS Retail Purchases",
        charge: "Free",
        note: "International POS/e-commerce purchases: 4% of transaction amount",
      },
    ],
    faqs: [
      {
        q: "What is the single-transaction ATM cash dispense limit at Meezan Bank ATMs?",
        a: "On Meezan Visa Silver, Gold, Platinum, Infinite, and Mastercard Titanium debit cards, a Meezan Bank ATM allows up to Rs. 200,000 in a single withdrawal transaction (up to your daily card limit). When using another bank's 1LINK ATM, the single-transaction dispense limit is capped at Rs. 50,000 on most tiers (Rs. 200,000 on Visa Infinite).",
      },
      {
        q: "How much does Meezan Bank charge for withdrawing cash from another bank's 1LINK ATM?",
        a: "According to Meezan Bank's 2026 debit card fee schedule, cash withdrawals on other banks' 1LINK ATMs cost Rs. 35 per transaction, and balance inquiries on 1LINK/MNET ATMs cost Rs. 5 per inquiry. Withdrawals at Meezan Bank ATMs are completely free.",
      },
      {
        q: "What is Meezan Bank's official 24/7 helpline if my ATM card gets stuck or lost?",
        a: "Call Meezan Bank's 24/7 Call Center immediately at 021-111-331-331 or 021-111-331-332 (from outside Pakistan dial +92-21-111-331-331), or toggle temporary card deactivation in one tap inside the Meezan Mobile App.",
      },
      {
        q: "What happens after 3 wrong PIN attempts at a Meezan Bank ATM?",
        a: "If an incorrect PIN is entered 3 consecutive times, Meezan Bank automatically deactivates the debit card to prevent unauthorized access. Contact 021-111-331-331 from your registered phone number to verify your identity and reactivate.",
      },
    ],
  },
  {
    slug: "hbl",
    shortName: "HBL",
    fullName: "Habib Bank Limited (HBL)",
    bankingModel: "Conventional & HBL Islamic Banking",
    logo: "/images/banks/bank_hbl.jpg",
    officialDomain: "hbl.com",
    officialWebsiteUrl: "https://www.hbl.com/",
    officialCardsUrl: "https://www.hbl.com/personal/cards/debit-cards/hbl-classic-debitcard",
    officialSocLabel: "HBL Schedule of Bank Charges (Jul–Dec 2026)",
    verifiedPeriod: "December 2026",
    branchesCount: "1,700+ branches",
    atmsCount: "2,300+ ATMs & CCDMs",
    coverageHighlight: "Largest private bank ATM network + 54,000+ Konnect agents",
    helplineDisplay: "021-111-111-425",
    helplineDial: "021111111425",
    mobileAppName: "HBL Mobile",
    onUsWithdrawalFee: "Free (standard accounts)",
    offUs1LinkFee: "Rs. 35 / transaction",
    offUsBalanceInquiryFee: "As per 1LINK SOBC",
    receiptFeeNote: "Monthly free on-us bundle applies to specific account tiers per SOBC Section C-22",
    minDailyAtmLimit: "Rs. 50,000",
    maxDailyAtmLimit: "Rs. 1,000,000",
    cdmAvailable: true,
    cdmSummary:
      "Operates Cash & Cheque Deposit Machines (CCDMs) at flagship commercial branches plus Konnect cash-in points across urban and rural districts.",
    biometricAtmSummary:
      "Biometric verification supported across HBL branch ATMs and Konnect touchpoints, with HBL Mobile QR payments at 47,000+ locations.",
    activationSteps: [
      "Send an SMS from your HBL-registered mobile number to 14250 (conventional) or 4250 (HBL Islamic) typing DC followed by the last 4 digits of your card (example: DC4321) to receive a 5-digit activation code valid for 3 days.",
      "Visit any HBL ATM with your card, insert it, choose your language, and enter the 5-digit activation code.",
      "Enter your date of birth (DDMMYYYY) and 13-digit CNIC, then set and confirm your 4-digit ATM & POS PIN — or activate directly inside HBL Mobile.",
    ],
    cardCapturePolicy:
      "Use HBL Mobile > Card Management to temporarily block/unblock, permanently block, adjust daily ATM withdrawal limits, or request a replacement card instantly, or call HBL 24-hour PhoneBanking at 021-111-111-425.",
    cardTiers: [
      {
        cardTier: "HBL PayPak DebitCard (Conventional & Islamic)",
        network: "PayPak (Domestic)",
        singleTxAtmLimit: "Up to daily limit",
        dailyAtmLimit: "Rs. 50,000",
        dailyPosEcommerceLimit: "Rs. 100,000",
        dailyTransferLimit: "Rs. 150,000",
      },
      {
        cardTier: "HBL Islamic Classic DebitCard",
        network: "Mastercard / Visa / UnionPay",
        singleTxAtmLimit: "Up to daily limit",
        dailyAtmLimit: "Rs. 50,000",
        dailyPosEcommerceLimit: "As per Islamic SOBC",
        dailyTransferLimit: "As per Islamic SOBC",
      },
      {
        cardTier: "HBL Classic DebitCard",
        network: "Mastercard / Visa / UnionPay",
        singleTxAtmLimit: "Up to daily limit",
        dailyAtmLimit: "Rs. 100,000",
        dailyPosEcommerceLimit: "Rs. 250,000",
        dailyTransferLimit: "Rs. 300,000",
      },
      {
        cardTier: "HBL Gold DebitCard",
        network: "Mastercard / Visa",
        singleTxAtmLimit: "Up to daily limit",
        dailyAtmLimit: "Rs. 200,000",
        dailyPosEcommerceLimit: "Higher tier limit (manageable in HBL Mobile)",
        dailyTransferLimit: "Higher tier limit (manageable in HBL Mobile)",
      },
      {
        cardTier: "HBL World DebitCard",
        network: "Mastercard",
        singleTxAtmLimit: "Up to daily limit",
        dailyAtmLimit: "Rs. 500,000",
        dailyPosEcommerceLimit: "Rs. 3,000,000",
        dailyTransferLimit: "Rs. 3,000,000",
      },
      {
        cardTier: "HBL Prestige World Elite DebitCard",
        network: "Mastercard",
        singleTxAtmLimit: "Up to daily limit",
        dailyAtmLimit: "Rs. 1,000,000",
        dailyPosEcommerceLimit: "Rs. 5,000,000",
        dailyTransferLimit: "Rs. 5,000,000",
      },
    ],
    feeSchedule: [
      {
        service: "Cash Withdrawal at HBL ATM (On-Us)",
        charge: "Free",
        note: "Free across 2,300+ HBL ATMs; SOBC Section C-22 governs specific bundled accounts",
      },
      {
        service: "Cash Withdrawal at Other Bank 1LINK ATM",
        charge: "Rs. 35 per transaction",
        note: "Standard 1LINK off-us domestic switch charge",
      },
      {
        service: "HBL Asaan / Nisa Asaan PayPak Issuance",
        charge: "Free at account opening",
        note: "Annual/replacement charges follow prevailing HBL SOBC",
      },
      {
        service: "Card Limit Adjustment & Temporary Block",
        charge: "Free via HBL Mobile",
        note: "Instant self-service ATM & POS limit slider inside HBL Mobile",
      },
    ],
    faqs: [
      {
        q: "How many ATMs and branches does HBL operate in Pakistan?",
        a: "Per HBL's official 2026 disclosures, HBL operates Pakistan's largest private banking footprint with 1,700+ branches, 2,300+ ATMs and Cash/Cheque Deposit Machines (CCDMs), and over 54,000 Konnect by HBL branchless agents.",
      },
      {
        q: "What are the daily ATM cash withdrawal limits on HBL debit cards?",
        a: "Daily ATM cash withdrawal limits are Rs. 50,000 on HBL PayPak DebitCard, Rs. 100,000 on HBL Classic DebitCard (Mastercard, Visa, UnionPay), Rs. 200,000 on HBL Gold DebitCard, Rs. 500,000 on HBL World DebitCard, and Rs. 1,000,000 on HBL Prestige World Elite DebitCard.",
      },
      {
        q: "How do I activate a new HBL debit card and generate an ATM PIN?",
        a: "Either activate directly in HBL Mobile under Card Management, or send DC followed by the last 4 digits of your card (e.g., DC4321) to 14250 from your registered phone number. Take the 5-digit code (valid 3 days) to any HBL ATM and enter your DOB (DDMMYYYY) and 13-digit CNIC to set your 4-digit PIN.",
      },
      {
        q: "How can I immediately block a stuck or lost HBL ATM card?",
        a: "Open HBL Mobile > Card Management to temporarily or permanently block your card in seconds, or dial HBL 24-hour PhoneBanking at 021-111-111-425.",
      },
    ],
  },
  {
    slug: "bank-al-habib",
    shortName: "Bank AL Habib",
    fullName: "Bank AL Habib Limited (BAHL)",
    bankingModel: "Conventional & 475+ Islamic Branches",
    logo: "/images/banks/bank_alhabib.jpg",
    officialDomain: "bankalhabib.com",
    officialWebsiteUrl: "https://www.bankalhabib.com/",
    officialCardsUrl: "https://www.bankalhabib.com/debit-cards",
    officialSocLabel: "Bank AL Habib Schedule of Charges (2026, excl. FED)",
    verifiedPeriod: "December 2026",
    branchesCount: "1,356 branches",
    atmsCount: "1,230+ ATMs (1,020+ on-site · 210+ off-site)",
    coverageHighlight: "100% of branches equipped with ATMs + 475 Islamic branches in 158+ cities",
    helplineDisplay: "021-111-014-014",
    helplineDial: "021111014014",
    mobileAppName: "AL Habib Mobile App",
    onUsWithdrawalFee: "Free (decline paper slip)",
    offUs1LinkFee: "Rs. 35 / transaction",
    offUsBalanceInquiryFee: "Rs. 4.67 / inquiry",
    receiptFeeNote: "Rs. 4.67 charged for printed paper ATM receipts (both on-net & off-net, excl. FED)",
    minDailyAtmLimit: "Rs. 150,000 (Standard)",
    maxDailyAtmLimit: "Rs. 1,000,000",
    cdmAvailable: true,
    cdmSummary:
      "Automated Cash Deposit Machines credit beneficiary accounts immediately, print an instant depositor receipt, and trigger SMS confirmation to the account holder.",
    biometricAtmSummary:
      "Biometric verification supported at branches and via the dedicated AL Habib Biometric Verification App for digital accounts.",
    activationSteps: [
      "After card production, Bank AL Habib sends a One-Time Password (OTP) to your registered mobile number or email (collect and activate within 360 days of issuance).",
      "Insert your new card into any Bank AL Habib ATM, enter your 13-digit CNIC (without dashes) and Date of Birth in DDMMYYYY format (e.g., 30061990), then enter the OTP.",
      "Choose and confirm your 4-digit PIN — or activate via AL Habib Mobile App > Debit Card Management > Manage Card, or by calling 021-111-014-014.",
    ],
    cardCapturePolicy:
      "Daily ATM withdrawal limits on Bank AL Habib debit cards are fixed by card tier and cannot be manually raised without upgrading the card. If a card is lost, captured, or compromised, block it immediately via AL Habib Mobile App / Netbanking or call (+92-21) 111-014-014.",
    cardTiers: [
      {
        cardTier: "PayPak Young Savers Debit Card",
        network: "PayPak (Minor / Youth)",
        singleTxAtmLimit: "Rs. 3,000",
        dailyAtmLimit: "Rs. 3,000",
        dailyPosEcommerceLimit: "Domestic 3D Secure",
        dailyTransferLimit: "Youth account cap",
      },
      {
        cardTier: "UnionPay / UnionPay Apna Debit Card",
        network: "UnionPay",
        singleTxAtmLimit: "Up to daily limit",
        dailyAtmLimit: "Rs. 150,000 (Supp: Rs. 50,000)",
        dailyPosEcommerceLimit: "Local & International",
        dailyTransferLimit: "As per BAHL SOC",
      },
      {
        cardTier: "Visa Silver / Digital Classic / Woman / Remit",
        network: "Visa",
        singleTxAtmLimit: "Up to daily limit",
        dailyAtmLimit: "Rs. 200,000 (Supp: Rs. 75,000)",
        dailyPosEcommerceLimit: "Rs. 250,000 (Supp: Rs. 150,000)",
        dailyTransferLimit: "Rs. 300,000",
      },
      {
        cardTier: "AL Habib Digital Account Gold",
        network: "Visa",
        singleTxAtmLimit: "Up to daily limit",
        dailyAtmLimit: "Rs. 200,000 (Supp: Rs. 100,000)",
        dailyPosEcommerceLimit: "Rs. 500,000 (Supp: Rs. 200,000)",
        dailyTransferLimit: "Rs. 400,000",
      },
      {
        cardTier: "Visa Gold Debit Card",
        network: "Visa",
        singleTxAtmLimit: "Up to daily limit",
        dailyAtmLimit: "Rs. 250,000 (Supp: Rs. 100,000)",
        dailyPosEcommerceLimit: "Rs. 500,000 (Supp: Rs. 200,000)",
        dailyTransferLimit: "Rs. 400,000",
      },
      {
        cardTier: "Visa Platinum Debit Card",
        network: "Visa",
        singleTxAtmLimit: "Up to daily limit",
        dailyAtmLimit: "Rs. 300,000 (Supp: Rs. 150,000)",
        dailyPosEcommerceLimit: "Rs. 1,000,000 (Supp: Rs. 250,000)",
        dailyTransferLimit: "Rs. 500,000",
      },
      {
        cardTier: "AL Habib Visa Signature Debit Card",
        network: "Visa",
        singleTxAtmLimit: "Up to daily limit",
        dailyAtmLimit: "Rs. 1,000,000 (Supp: Rs. 1,000,000)",
        dailyPosEcommerceLimit: "Rs. 1,500,000",
        dailyTransferLimit: "Rs. 2,000,000",
      },
    ],
    feeSchedule: [
      {
        service: "Cash Withdrawal at Bank AL Habib ATM (On-Net)",
        charge: "Free",
        note: "Every Bank AL Habib branch in Pakistan is equipped with an on-site ATM",
      },
      {
        service: "Cash Withdrawal at Other Bank 1LINK ATM",
        charge: "Rs. 35 per transaction",
        note: "Exclusive of FED as published on BAHL 2026 Debit Cards tariff",
      },
      {
        service: "Balance Inquiry at Local 1LINK ATM",
        charge: "Rs. 4.67 per transaction",
        note: "Exclusive of FED",
      },
      {
        service: "ATM Paper Receipt Printing (On-Net & Off-Net)",
        charge: "Rs. 4.67 per receipt",
        note: "Charged on both cash withdrawal & balance inquiry printed slips — select No Receipt to avoid",
      },
      {
        service: "IBFT via Bank AL Habib ATM",
        charge: "Free up to Rs. 25,000 / month",
        note: "Above Rs. 25,000/month: 0.1% of amount or Rs. 200, whichever is lower",
      },
      {
        service: "International ATM Cash Withdrawal",
        charge: "4.50% or Rs. 300 (whichever is higher)",
        note: "Freelancer FCY USD card permits international ATM withdrawals up to PKR 300k eq/day (no local PKR ATM withdrawals)",
      },
    ],
    faqs: [
      {
        q: "Does Bank AL Habib charge for printing an ATM paper receipt?",
        a: "Yes. Per Bank AL Habib's official debit card fee schedule, printing an ATM receipt costs Rs. 4.67 (exclusive of FED) on both Bank AL Habib (on-net) and other banks' (off-net) ATMs for cash withdrawals and balance inquiries. Choose not to print a paper slip to keep on-net withdrawals completely free.",
      },
      {
        q: "Can I temporarily increase my Bank AL Habib daily ATM cash withdrawal limit?",
        a: "No. Bank AL Habib's official Debit Card FAQ specifies that daily ATM cash withdrawal limits cannot be manually modified on a card — to access a higher daily withdrawal cap (from Rs. 150,000/200,000 up to Rs. 300,000 or Rs. 1,000,000), you must upgrade to a higher debit card tier.",
      },
      {
        q: "Why does my Bank AL Habib Freelancer FCY Debit Card decline at Pakistani ATMs?",
        a: "Bank AL Habib's Freelancer (FCY) USD Debit Card is issued against Exporters' Special Foreign Currency Accounts (ESFCA) and strictly does not permit local ATM cash withdrawals inside Pakistan; it only allows POS/e-commerce payments and international ATM withdrawals.",
      },
      {
        q: "How many ATMs and branches does Bank AL Habib have across Pakistan?",
        a: "Bank AL Habib operates 1,356 branches nationwide (including 475+ dedicated Islamic branches across 158+ cities), with every branch equipped with an ATM — totaling over 1,020 on-site ATMs and 210+ off-site ATMs.",
      },
    ],
  },
  {
    slug: "ubl",
    shortName: "UBL",
    fullName: "United Bank Limited (UBL)",
    bankingModel: "Conventional & UBL Ameen Islamic Banking",
    logo: "/images/banks/bank_ubl.jpg",
    officialDomain: "ubldigital.com",
    officialWebsiteUrl: "https://www.ubldigital.com/",
    officialCardsUrl: "https://ubldigital.com/ATMs-and-CDMs",
    officialSocLabel: "UBL Schedule of Bank Charges (Jul–Dec 2026)",
    verifiedPeriod: "December 2026",
    branchesCount: "1,400+ branches",
    atmsCount: "1,100+ ATMs & CDMs",
    coverageHighlight: "Up to Rs. 100,000 single-transaction dispense + 44,000+ Omni touchpoints",
    helplineDisplay: "021-111-825-888",
    helplineDial: "021111825888",
    mobileAppName: "UBL Digital App",
    onUsWithdrawalFee: "Free (Rs. 0)",
    offUs1LinkFee: "Rs. 35 / transaction",
    offUsBalanceInquiryFee: "As per UBL 2026 SOC",
    receiptFeeNote: "UBL Signature / Ameen Signature Priority accounts enjoy free 1LINK/MNET ATM withdrawals",
    minDailyAtmLimit: "Rs. 100,000",
    maxDailyAtmLimit: "Rs. 400,000+",
    cdmAvailable: true,
    cdmSummary:
      "Dedicated UBL Cash Deposit Machines (CDMs) across key urban branches supporting direct UBL and UBL Omni account cash deposits 24/7.",
    biometricAtmSummary:
      "Cardless account access & cash withdrawal using only a NADRA thumb impression at biometric UBL ATMs — plus 24/7 self-service NADRA CNIC renewal expiry updates directly on the ATM screen.",
    activationSteps: [
      "Visit any UBL ATM nationwide for 24/7 self-service debit card activation without calling the helpline, or activate inside the UBL Digital App.",
      "New-to-bank customers can also call the UBL Contact Center at 021-111-825-888 from their registered phone number to activate their card and generate an ATM PIN.",
      "To modify daily limits or manage online usage sessions, log into UBL Digital App or UBL Netbanking.",
    ],
    cardCapturePolicy:
      "If your UBL debit card is captured or lost, block it immediately via the UBL Digital App or by calling UBL's 24/7 Contact Center at 021-111-825-888. Even if a physical branch closes or merges, UBL keeps on-site 24/7 ATMs operational under the nearest managing branch.",
    cardTiers: [
      {
        cardTier: "UBL PayPak Debit Card",
        network: "PayPak (Domestic)",
        singleTxAtmLimit: "Up to Rs. 100,000 (at UBL ATM)",
        dailyAtmLimit: "Rs. 100,000",
        dailyPosEcommerceLimit: "Rs. 150,000",
        dailyTransferLimit: "As per UBL EFT guidelines",
      },
      {
        cardTier: "UBL Visa Classic Debit Card",
        network: "Visa",
        singleTxAtmLimit: "Up to Rs. 100,000 (at UBL ATM)",
        dailyAtmLimit: "Rs. 100,000 – Rs. 140,000",
        dailyPosEcommerceLimit: "Up to Rs. 140,000 combined",
        dailyTransferLimit: "As per UBL EFT guidelines",
      },
      {
        cardTier: "UBL UnionPay International Debit Card",
        network: "UnionPay",
        singleTxAtmLimit: "Up to Rs. 100,000 (at UBL ATM)",
        dailyAtmLimit: "Rs. 200,000",
        dailyPosEcommerceLimit: "Rs. 200,000",
        dailyTransferLimit: "Rs. 100,000 (to UBL IBFT tier)",
      },
      {
        cardTier: "UBL Visa Premium / Mastercard Premium / Urooj",
        network: "Visa / Mastercard",
        singleTxAtmLimit: "Up to Rs. 100,000 (at UBL ATM)",
        dailyAtmLimit: "Rs. 200,000",
        dailyPosEcommerceLimit: "Rs. 300,000",
        dailyTransferLimit: "Instant IBFT to 30+ banks & wallets",
      },
      {
        cardTier: "UBL Visa Premium Plus Debit Card",
        network: "Visa",
        singleTxAtmLimit: "Up to Rs. 100,000 (at UBL ATM)",
        dailyAtmLimit: "Rs. 400,000",
        dailyPosEcommerceLimit: "Rs. 500,000",
        dailyTransferLimit: "Rs. 500,000 (Daily ATM IBFT)",
      },
    ],
    feeSchedule: [
      {
        service: "Cash Withdrawal at UBL ATM (On-Us)",
        charge: "Free",
        note: "Withdraw up to Rs. 100,000 in a single dispense at UBL ATMs",
      },
      {
        service: "Cash Withdrawal at Other Bank 1LINK ATM",
        charge: "Rs. 35 per transaction",
        note: "Published in UBL 2026 Schedule of Bank Charges (subject to 1LINK/SBP switch updates)",
      },
      {
        service: "UBL Signature / Ameen Signature Priority 1LINK Withdrawal",
        charge: "Free",
        note: "Fee waived across UBL, 1LINK, and MNET ATMs for Signature Priority accounts",
      },
      {
        service: "Cardless Biometric ATM Access & CNIC Renewal Update",
        charge: "Free at Biometric UBL ATMs",
        note: "Thumb-impression cash access and 24/7 CNIC expiry update without branch queue",
      },
    ],
    faqs: [
      {
        q: "How much cash can a UBL ATM dispense in a single transaction?",
        a: "According to UBL's official ATMs & CDMs specification, UBL cardholders can withdraw up to Rs. 100,000 in a single transaction at UBL ATMs (within their card's daily withdrawal limit), reducing the need for multiple repeat withdrawals.",
      },
      {
        q: "Can I withdraw cash from a UBL ATM without my debit card?",
        a: "Yes. Biometric-enabled UBL ATMs allow UBL account holders to access their account and withdraw cash cardlessly using only their NADRA-verified thumb impression, and even update renewed CNIC expiry details 24/7.",
      },
      {
        q: "What is UBL's 1LINK off-us ATM withdrawal fee in 2026?",
        a: "Per UBL's 2026 Schedule of Bank Charges, withdrawing cash from non-UBL 1LINK ATMs costs Rs. 35 per transaction on standard accounts, while withdrawals at UBL ATMs are free (and UBL Signature Priority accounts receive free 1LINK/MNET withdrawals).",
      },
      {
        q: "How do I activate a UBL debit card or block a stuck card?",
        a: "You can activate a new UBL debit card 24/7 directly at any UBL ATM without placing a phone call, or via the UBL Digital App. For emergency card blocking or dispute logging, use the UBL Digital App or dial 021-111-825-888.",
      },
    ],
  },
];

export function getBankProfileBySlug(
  slug: string,
): PakistanBankProfile | undefined {
  return PAKISTAN_BANK_PROFILES.find((b) => b.slug === slug);
}

export const PROFILE_SLUG_BY_BANK_NAME: Record<
  string,
  PakistanBankProfile["slug"]
> = {
  HBL: "hbl",
  "Meezan Bank": "meezan-bank",
  UBL: "ubl",
  "Bank AL Habib": "bank-al-habib",
};
