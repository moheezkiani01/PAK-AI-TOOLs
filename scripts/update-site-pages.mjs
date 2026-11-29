import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();

const aboutMarkdown = `## Why PakAITools Exists
In Pakistan, digital creators, remote software engineers, students, and boutique agencies face a recurring hurdle when attempting to access modern software tools: international payment friction. Most leading global artificial intelligence platforms, creative suites, VPNs, and productivity software require international Visa or Mastercard credit cards. Even when domestic bank cards function, users encounter unpredictable foreign currency exchange markups, international transaction withholding taxes, and sudden subscription rejections.

PakAITools was established to permanently resolve this friction. We operate an independent digital software marketplace providing fixed Pakistani Rupee (PKR) pricing across 241 software plans. By accepting domestic mobile wallets including JazzCash, EasyPaisa, SadaPay, NayaPay, and Raast bank transfers, we enable Pakistani digital workers to purchase vital software subscriptions without international cards.

## Founder & Business Background
PakAITools was founded by **Moheez Kiani**, a Pakistani technology entrepreneur and digital tools specialist. Operating out of Rawalpindi and Islamabad, Moheez manages vendor procurement, product verification, and customer service. Having personally experienced the challenges of paying for remote work tools in Pakistan, Moheez established PakAITools on the principles of transparent pricing, upfront warranty terms, and responsive human support via WhatsApp.

We are an independent reseller. We are not officially affiliated with, endorsed by, or partnered with OpenAI, Anthropic, Google, Adobe, Canva, Netflix, Microsoft, or any other trademark owner. All brand marks and product names remain the intellectual property of their respective creators.

## Complete Order Lifecycle: How Orders Work
Every order at PakAITools follows a structured, transparent five-step lifecycle:

1. **Plan Selection & Inquiry:** You browse our categorized catalog, review plan specifications, duration, account type, and warranty duration, then click the WhatsApp order button to initiate a chat with our support team.
2. **Payment via Local Methods:** Our support agent shares our verified domestic payment coordinates (JazzCash, EasyPaisa, SadaPay, NayaPay, Raast / bank transfer, or Binance Pay USDT for international clients). You transfer the exact fixed PKR amount with zero hidden charges.
3. **Payment Verification:** You send a screenshot or transaction ID of your transfer. Our billing team confirms receipt within 2 to 5 minutes.
4. **Subscription Preparation & Dispatch:** For instant-ready stock (pre-configured private accounts, vouchers, and shared profiles), delivery is completed via WhatsApp within 15 minutes after payment verification during normal operating hours. Custom own-account upgrades or developer API setups typically take 1 to 3 hours depending on vendor verification queues.
5. **Confirmation & Onboarding:** We provide clear login instructions, backup recovery guidance, and warranty terms. Once you confirm successful access, the order is marked complete.

## Understanding Our Account Types
We clearly distinguish account delivery types across all product listings:

- **Private Accounts:** Dedicated, full accounts registered with individual login credentials. You have exclusive access, can customize workspace settings, and maintain private history.
- **Shared & Profile Slots:** Cost-effective individual profiles within a multi-user workspace or family plan. Each user is assigned an isolated profile pin. To preserve access for all members, changing shared passwords or modifying billing details is strictly prohibited.
- **Own-Account Upgrades:** The subscription is applied directly to your personal email address via official workspace invite or activation code. When workspace invites are used, no passwords ever change hands. In instances where direct billing upgrade requires temporary login access, our team strictly requests temporary credentials, activates the subscription, and immediately instructs you to change your password post-delivery.
- **API Balances & eSIM Data:** Delivered via digital API tokens, license keys, or eSIM QR codes ready for instant scanning.

## Warranty, Replacement, and Refund Policy
Every plan on PakAITools displays an explicit warranty period directly on the product card before you order. We do not bury warranty terms in fine print.
- **Prompt Replacement:** If an account encounters an access disruption or vendor restriction during its stated warranty period, our WhatsApp support team investigates and restores access or delivers a replacement account within 24 hours.
- **Pro-Rata Refunds:** If a replacement cannot be provided due to platform-wide outages or vendor discontinuation, we issue a fair pro-rata refund or store credit for the remaining unused days. Full terms are detailed in our [Refund & Warranty Policy](/refund-warranty-policy/).

## Support Hours & Contact Information
Our operations and WhatsApp desk operate 7 days a week:
- **Operating Hours:** Monday to Sunday, 6:00 AM to 2:00 AM PKT (Pakistan Standard Time, UTC+5).
- **Orders Outside Hours:** Orders submitted outside operating hours are queued and processed first thing at 6:00 AM PKT.
- **Direct WhatsApp:** [+92 321 9305619](https://wa.me/923219305619)
- **Official Email:** [support@pakaitools.store](mailto:support@pakaitools.store)
- **Website:** [pakaitools.store](https://pakaitools.store/)`;

const contactMarkdown = `## How to Reach Us
Our support team is available across two primary direct communication channels:

| Channel | Contact Point | Primary Purpose |
| :--- | :--- | :--- |
| **WhatsApp Support** | [+92 321 9305619](https://wa.me/923219305619) | Fast orders, instant payment verification, warranty claims |
| **Email Inquiries** | [support@pakaitools.store](mailto:support@pakaitools.store) | Bulk agency inquiries, business billing, formal support |

## Support Hours & Response Times
We operate 7 days a week to ensure your subscriptions remain active without unexpected downtime:
- **Operating Schedule:** Monday through Sunday, 6:00 AM to 2:00 AM PKT (Pakistan Standard Time, UTC+5).
- **WhatsApp Response Time:** Within 5 minutes during operating hours.
- **Email Response Time:** Within 1 hour during operating hours.
- **Outside Hours Messages:** Messages sent outside operating hours are answered promptly starting at 6:00 AM PKT.

## Before-Ordering Checklist
To ensure the quickest order delivery, please review this brief checklist before messaging us:
1. **Identify your preferred tool and plan duration** (e.g., ChatGPT Plus 1 Month, Canva Pro 1 Year, or NordVPN).
2. **Select your preferred account type:** Determine whether you require a private account, a budget-friendly shared profile slot, or an upgrade on your own email.
3. **Verify device compatibility:** Confirm whether you will use the tool on desktop (Windows/Mac), mobile (iOS/Android), or browser.
4. **Prepare your local payment app:** Have JazzCash, EasyPaisa, SadaPay, NayaPay, or mobile banking ready for quick transfer.

## Warranty Claim Checklist
If you experience an unexpected login or access issue during your plan's active warranty window, message us on WhatsApp with the following items for fastest resolution:
1. **Order Reference:** Your WhatsApp number used during purchase or the invoice reference.
2. **Product Name:** Exact subscription plan purchased (e.g., Claude Pro Full Private 1 Month).
3. **Screenshot of Error:** A full screenshot showing the specific error code or login rejection screen.
4. **Account Email / Profile Name:** The specific username or profile slot experiencing the issue.
5. **Please Note:** Do not attempt to modify account recovery emails or shared passwords on slot accounts before contacting us, as unauthorized setting changes void warranty protection.

## Safety & Anti-Fraud Notice
PakAITools strictly operates from our single verified WhatsApp number **+92 321 9305619** and official email **support@pakaitools.store**. We will never contact you from alternative numbers asking for bank PINs, OTP codes, or personal debit card details. Always verify the domain in your browser is **pakaitools.store**.`;

const aboutWords = aboutMarkdown.split(/\s+/).length;
const contactWords = contactMarkdown.split(/\s+/).length;
console.log(`About words: ${aboutWords}, Contact words: ${contactWords}`);

// Update site_pages_extracted.json
const extractedPath = path.join(ROOT_DIR, 'site_pages_extracted.json');
if (fs.existsSync(extractedPath)) {
  const data = JSON.parse(fs.readFileSync(extractedPath, 'utf8'));
  data.pages.about.c = aboutMarkdown;
  data.pages.contact.c = contactMarkdown;
  fs.writeFileSync(extractedPath, JSON.stringify(data, null, 2), 'utf8');
  console.log('Updated site_pages_extracted.json');
}

// Update data/site_pages.json
const dataPath = path.join(ROOT_DIR, 'data', 'site_pages.json');
if (fs.existsSync(dataPath)) {
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  data.pages.about.c = aboutMarkdown;
  data.pages.contact.c = contactMarkdown;
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), 'utf8');
  console.log('Updated data/site_pages.json');
}
