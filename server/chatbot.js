import fs from 'node:fs';
import path from 'node:path';

const packagesJsonPath = path.resolve(process.cwd(), 'shared', 'packages.json');
const catalog = JSON.parse(fs.readFileSync(packagesJsonPath, 'utf-8'));

const DEST_KEYWORDS = {
  Pachmarhi: ['pachmarhi', 'pachmari', 'पचमढी', 'पचमढ़ी', 'satpura', 'bee falls', 'dhoopgarh'],
  'Himachal Pradesh': ['himachal', 'shimla', 'manali', 'solang', 'dharamshala', 'dalhousie', 'kufri', 'हिमाचल', 'शिमला', 'मनाली'],
  Kashmir: ['kashmir', 'srinagar', 'gulmarg', 'pahalgam', 'sonamarg', 'dal lake', 'कश्मीर', 'काश्मीर', 'श्रीनगर', 'गुलमर्ग'],
  Konkan: ['konkan', 'kokan', 'ganpatipule', 'tarkarli', 'dapoli', 'ratnagiri', 'malvan', 'कोकण', 'गणपतीपुळे', 'तारकर्ली', 'दापोली'],
  'Customized Tour': ['custom', 'customized', 'other', 'customize', 'कस्टम', 'इतर'],
};

const TEXT = {
  en: {
    askDestination:
      'Which destination would you like to explore? We specialize in **Pachmarhi**, **Himachal Pradesh**, **Kashmir**, and **Konkan** (or a **Customized Tour**).',
    packagesIntro: (dest, list) =>
      `Here are our curated packages for **${dest}**:\n${list}\n\nNote: All packages are *Contact for Best Price* (custom quotes depend on dates, hotel choice & group size). Would you like to plan a trip to ${dest}? Please share your **travel dates** (e.g., 15 May to 20 May).`,
    askDates: 'Great choice! When are you planning to travel? Please share your approximate **travel start and end dates** (or month).',
    askTravellers: 'Got it! How many **adults and children** will be travelling (e.g., 2 adults, 1 child)?',
    askBudget: 'What is your **approximate total or per-person budget**? (You can also say "Flexible" for a custom quote.)',
    askContact: 'Almost done! Please share your **Full Name** and **10-digit Mobile Number** (and optional Email) so our Nagpur team can send you a tailored quote.',
    invalidPhone: 'Please share a valid **10-digit Indian mobile number** along with your **name** so our team can contact you.',
    summaryPrompt: (s) =>
      `Please review your enquiry summary:\n• **Destination:** ${s.destination}\n• **Package:** ${s.tourPackage || 'Best Suitable Option'}\n• **Travel Dates:** ${s.dates || 'Flexible'}\n• **Travellers:** ${s.adults} Adults, ${s.children} Children\n• **Approx. Budget:** ${s.budget || 'Flexible / Custom Quote'}\n• **Name:** ${s.fullName}\n• **Mobile:** ${s.mobile}\n• **Email:** ${s.email || 'Not provided'}\n\nReply **Confirm** to submit this enquiry to Bhatkanti Tours Nagpur, or tell me what to edit.`,
    submitted: (ref, emailNote) =>
      `Thank you! Your enquiry is confirmed and saved.\n• **Reference Number:** \`${ref}\`\n• ${emailNote}\n\nYou can also tap the **WhatsApp** button below to chat directly with our Nagpur travel desk (+91 9021463880).`,
    allPackagesSummary:
      'We offer **16 signature tour packages** across 4 destinations (4 each in **Pachmarhi**, **Himachal Pradesh**, **Kashmir**, and **Konkan**). Pricing is never fixed blindly—every quote is customized based on your dates & preferences (*Contact for Best Price*). Tell me which destination or trip style (Family, Couple/Honeymoon, Adventure, Group) interests you!',
    noPrices:
      'We do not display fixed or guessed prices because hotel availability, season, and transport options vary. Click **Get a Custom Quote** or share your dates & group size here, and our Nagpur team will share the best transparent quote!',
  },
  hi: {
    askDestination:
      'आप किस डेस्टिनेशन की यात्रा करना चाहेंगे? हमारे पास **पचमढ़ी (Pachmarhi)**, **हिमाचल प्रदेश (Himachal)**, **कश्मीर (Kashmir)** और **कोंकण (Konkan)** के बेहतरीन पैकेज हैं (या **Customized Tour**)।',
    packagesIntro: (dest, list) =>
      `**${dest}** के लिए हमारे प्रमुख टूर पैकेज:\n${list}\n\nनोट: सभी पैकेज के लिए *Contact for Best Price* लागू है। क्या आप इस ट्रिप की योजना बनाना चाहते हैं? कृपया अपनी **यात्रा की तारीखें (Travel Dates)** बताएं।`,
    askDates: 'बहुत बढ़िया! आप कब यात्रा करने की योजना बना रहे हैं? कृपया **यात्रा की तारीखें** बताएं।',
    askTravellers: 'बढ़िया! कुल कितने **वयस्क (Adults) और बच्चे (Children)** यात्रा करेंगे?',
    askBudget: 'आपका **अनुमानित बजट (Approximate Budget)** कितना है? (या आप "Flexible" लिख सकते हैं।)',
    askContact: 'लगभग हो गया! कृपया अपना **पूरा नाम** और **10 अंकों का मोबाइल नंबर** (और ईमेल यदि चाहें) लिखें ताकि हमारी नागपुर टीम आपसे संपर्क कर सके।',
    invalidPhone: 'कृपया अपना **नाम** और एक मान्य **10 अंकों का मोबाइल नंबर** लिखें।',
    summaryPrompt: (s) =>
      `कृपया अपनी इन्क्वायरी का सारांश जांचें:\n• **डेस्टिनेशन:** ${s.destination}\n• **पैकेज:** ${s.tourPackage || 'सुझाया गया पैकेज'}\n• **यात्रा की तारीखें:** ${s.dates || 'लचीली तारीखें'}\n• **यात्री:** ${s.adults} वयस्क, ${s.children} बच्चे\n• **अनुमानित बजट:** ${s.budget || 'कस्टम कोट'}\n• **नाम:** ${s.fullName}\n• **मोबाइल:** ${s.mobile}\n• **ईमेल:** ${s.email || 'दिया नहीं गया'}\n\nसबमिट करने के लिए **Confirm** लिखें (या जो बदलना है वह बताएं)।`,
    submitted: (ref, emailNote) =>
      `धन्यवाद! आपकी इन्क्वायरी सफलतापूर्वक दर्ज हो गई है।\n• **रेफरेंस नंबर:** \`${ref}\`\n• ${emailNote}\n\nआप नीचे **WhatsApp** बटन से सीधे +91 9021463880 पर भी बात कर सकते हैं।`,
    allPackagesSummary:
      'हमारे पास 4 डेस्टिनेशन (**पचमढ़ी, हिमाचल प्रदेश, कश्मीर, कोंकण**) में कुल **16 टूर पैकेज** उपलब्ध हैं। कीमतें तारीख और होटल की उपलब्धता के अनुसार तय होती हैं (*Contact for Best Price*)। बताइए आपको कौन सा डेस्टिनेशन पसंद है?',
    noPrices:
      'हम मनगढ़ंत कीमतें नहीं दिखाते क्योंकि होटल और सीजन के अनुसार रेट बदलते हैं। अपनी तारीखें और यात्रियों की संख्या बताएं—हमारी नागपुर टीम आपको सबसे बेहतर कोट देगी!',
  },
  mr: {
    askDestination:
      'तुम्हाला कोणत्या ठिकाणी फिरायला जायला आवडेल? आमच्याकडे **पचमढी (Pachmarhi)**, **हिमाचल प्रदेश (Himachal)**, **काश्मीर (Kashmir)** आणि **कोकण (Konkan)** साठी खास टूर पॅकेजेस आहेत (किंवा **Customized Tour**)।',
    packagesIntro: (dest, list) =>
      `**${dest}** साठी आमची खास टूर पॅकेजेस:\n${list}\n\nटीप: अचूक दरासाठी *Contact for Best Price* लागू आहे. तुम्हाला या सहलीचे नियोजन करायचे आहे का? कृपया तुमच्या **प्रवासाच्या तारखा (Travel Dates)** सांगा.`,
    askDates: 'छान निवड! तुम्ही कधी प्रवास करण्याचा विचार करत आहात? कृपया **प्रवासाच्या तारखा** (किंवा महिना) सांगा.',
    askTravellers: 'नक्कीच! एकूण किती **मोठी माणसे (Adults) आणि मुले (Children)** प्रवास करणार आहेत?',
    askBudget: 'तुमचे **अंदाजे बजेट (Approximate Budget)** किती आहे? (किंवा "Flexible" असे लिहा.)',
    askContact: 'जवळपास पूर्ण झाले! कृपया तुमचे **पूर्ण नाव** आणि **१० अंकी मोबाईल नंबर** (आणि हवे असल्यास ईमेल) द्या जेणेकरून आमची नागपूर टीम तुम्हाला कस्टम कोट पाठवू शकेल.',
    invalidPhone: 'कृपया तुमचे **नाव** आणि वैध **१० अंकी मोबाईल नंबर** द्या.',
    summaryPrompt: (s) =>
      `कृपया तुमच्या चौकशीचा सारांश तपासा:\n• **ठिकाण (Destination):** ${s.destination}\n• **पॅकेज:** ${s.tourPackage || 'योग्य पॅकेज'}\n• **प्रवासाच्या तारखा:** ${s.dates || 'ठरवायच्या आहेत'}\n• **प्रवासी:** ${s.adults} मोठे, ${s.children} मुले\n• **अंदाजे बजेट:** ${s.budget || 'कस्टम कोट'}\n• **नाव:** ${s.fullName}\n• **मोबाईल:** ${s.mobile}\n• **ईमेल:** ${s.email || 'दिलेला नाही'}\n\nचौकशी सबमिट करण्यासाठी **Confirm** पाठवा (किंवा काही बदलायचे असल्यास कळवा).`,
    submitted: (ref, emailNote) =>
      `धन्यवाद! तुमची चौकशी यशस्वीरित्या नोंदवली गेली आहे.\n• **संदर्भ क्रमांक (Ref No):** \`${ref}\`\n• ${emailNote}\n\nतुम्ही खालील **WhatsApp** बटणावरून थेट +91 9021463880 वरही संपर्क साधू शकता.`,
    allPackagesSummary:
      'आमच्याकडे ४ प्रमुख ठिकाणांसाठी (**पचमढी, हिमाचल प्रदेश, काश्मीर, कोकण**) एकूण **१६ टूर पॅकेजेस** आहेत. अचूक दर तारखा व हॉटेलनुसार ठरवले जातात (*Contact for Best Price*). तुम्हाला कोणते ठिकाण किंवा टूर प्रकार आवडेल ते सांगा!',
    noPrices:
      'हॉटेल उपलब्धता आणि हंगामानुसार दर बदलत असल्याने आम्ही अंदाजे किमती दाखवत नाही. कृपया तुमच्या तारखा आणि प्रवाशांची संख्या सांगा—आमची नागपूर टीम तुम्हाला सर्वोत्तम दर देईल!',
  },
};

export function detectLanguage(text, preferredLang = 'en') {
  if (/[\u0900-\u097F]/.test(text)) {
    const marathiHints = ['आहे', 'तुम्ही', 'मला', 'पाहिजे', 'किंमत', 'कधी', 'कोकण', 'काश्मीर', 'किती', 'नाव', 'सांगा', 'होय', 'नक्की'];
    const hindiHints = ['हैं', 'मुझे', 'चाहिए', 'कितना', 'कब', 'बताइए', 'कहाँ', 'हाँ', 'कृपया', 'मेरा'];
    const mrScore = marathiHints.filter((w) => text.includes(w)).length;
    const hiScore = hindiHints.filter((w) => text.includes(w)).length;
    if (mrScore > hiScore) return 'mr';
    if (hiScore > mrScore) return 'hi';
    return preferredLang === 'mr' || preferredLang === 'hi' ? preferredLang : 'mr';
  }
  return ['en', 'hi', 'mr'].includes(preferredLang) ? preferredLang : 'en';
}

function findDestinationInText(text) {
  const lower = text.toLowerCase();
  for (const [dest, keys] of Object.entries(DEST_KEYWORDS)) {
    if (keys.some((k) => lower.includes(k))) return dest;
  }
  return null;
}

function findPackageInText(text, destination) {
  const lower = text.toLowerCase();
  const pool = destination
    ? catalog.packages.filter((p) => p.destination.toLowerCase() === destination.toLowerCase())
    : catalog.packages;
  for (const pkg of pool) {
    if (lower.includes(pkg.name.toLowerCase())) return pkg;
  }
  // Match by trip style keywords
  if (lower.includes('honeymoon') || lower.includes('हनीमून')) {
    return pool.find((p) => p.suitableFor.toLowerCase().includes('couple')) || null;
  }
  if (lower.includes('adventure') || lower.includes('trek')) {
    return pool.find((p) => p.suitableFor.toLowerCase().includes('adventure')) || null;
  }
  if (lower.includes('weekend')) {
    return pool.find((p) => p.duration.startsWith('2 Nights')) || null;
  }
  if (lower.includes('grand') || lower.includes('group')) {
    return pool.find((p) => p.name.toLowerCase().includes('grand')) || null;
  }
  return null;
}

function formatPackagesForDestination(dest) {
  const list = catalog.packages
    .filter((p) => p.destination.toLowerCase() === dest.toLowerCase())
    .map((p, idx) => `${idx + 1}. **${p.name}** (${p.duration}) – ${p.attractions.join(', ')} *(${p.suitableFor})*`);
  return list.join('\n');
}

function extractPhone(text) {
  const match = text.match(/(?:\+91[\s-]?)?([6-9]\d{9})\b/);
  return match ? `+91 ${match[1]}` : null;
}

function extractEmail(text) {
  const match = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  return match ? match[0] : null;
}

function extractTravellers(text) {
  const lower = text.toLowerCase();
  let adults = null;
  let children = 0;
  const adultMatch = lower.match(/(\d+)\s*(?:adult|adults|people|persons|pax|member|members|मोठे|व्यक्ति|वयस्क)/);
  const childMatch = lower.match(/(\d+)\s*(?:child|children|kid|kids|मुले|बच्चे)/);
  if (adultMatch) adults = Number(adultMatch[1]);
  if (childMatch) children = Number(childMatch[1]);
  if (adults === null) {
    const bareNumber = lower.match(/\b(\d{1,2})\b/);
    if (bareNumber && Number(bareNumber[1]) > 0 && Number(bareNumber[1]) <= 40) {
      adults = Number(bareNumber[1]);
    }
  }
  return adults !== null ? { adults, children } : null;
}

async function tryLLMResponse(messages, state, lang) {
  const systemInstruction = `You are "Bhatkanti Travel Assistant", the friendly multilingual (English, Hindi, Marathi) AI travel assistant for BHATKANTI TOURS NAGPUR (Nagpur, Maharashtra, India | Email: bhatkantitoursnagpur@gmail.com | WhatsApp: +91 9021463880).
Rules:
1. Reply in ${lang === 'mr' ? 'Marathi' : lang === 'hi' ? 'Hindi' : 'English'} (or match the user's latest language).
2. NEVER invent prices, hotel availability, or unverified services. Always state "Contact for Best Price" / "Get a Custom Quote".
3. Recommend from our exact 16 packages across Pachmarhi (4), Himachal Pradesh (4), Kashmir (4), and Konkan (4):
${catalog.packages.map((p) => `- ${p.destination}: ${p.name} (${p.duration}) | Attractions: ${p.attractions.join(', ')} | Suitable for: ${p.suitableFor}`).join('\n')}
4. Help collect: destination, preferred package, travel dates, adults & children count, approximate budget, full name, and 10-digit mobile number.
5. Current collected state: ${JSON.stringify(state)}. Keep responses concise, warm, and well-formatted.`;

  if (process.env.GEMINI_API_KEY) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`;
      const contents = messages.slice(-10).map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents,
          generationConfig: { temperature: 0.4, maxOutputTokens: 450 },
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return text.trim();
      }
    } catch {
      // fallback to built-in engine
    }
  }

  if (process.env.OPENAI_API_KEY) {
    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemInstruction },
            ...messages.slice(-10).map((m) => ({ role: m.role, content: m.content })),
          ],
          temperature: 0.4,
          max_tokens: 450,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.choices?.[0]?.message?.content;
        if (text) return text.trim();
      }
    } catch {
      // fallback to built-in engine
    }
  }

  return null;
}

export async function handleChatTurn({ message, history = [], state = {}, language = 'en' }) {
  const userText = String(message || '').trim();
  const lang = detectLanguage(userText, language);
  const t = TEXT[lang];

  const nextState = {
    step: state.step || 'start',
    destination: state.destination || '',
    tourPackage: state.tourPackage || '',
    dates: state.dates || '',
    adults: state.adults ?? null,
    children: state.children ?? 0,
    budget: state.budget || '',
    fullName: state.fullName || '',
    mobile: state.mobile || '',
    email: state.email || '',
    awaitingConfirmation: Boolean(state.awaitingConfirmation),
  };

  // Detect any package or destination mentioned anytime
  const mentionedDest = findDestinationInText(userText);
  if (mentionedDest) {
    nextState.destination = mentionedDest;
  }
  const mentionedPkg = findPackageInText(userText, nextState.destination || mentionedDest);
  if (mentionedPkg) {
    nextState.destination = mentionedPkg.destination;
    nextState.tourPackage = mentionedPkg.name;
  }

  const lower = userText.toLowerCase();

  // Check if user is confirming a ready summary
  const isConfirming =
    nextState.awaitingConfirmation &&
    /^(confirm|yes|submit|ok|okay|haan|ha|ho|हो|होय|हाँ|सबमिट|नक्की)\b/i.test(lower);

  if (isConfirming) {
    return {
      reply: null, // Caller will persist enquiry and format submitted message
      action: 'submit_enquiry',
      state: nextState,
      language: lang,
    };
  }

  // Extract inline contact info if provided
  const phone = extractPhone(userText);
  if (phone) nextState.mobile = phone;
  const email = extractEmail(userText);
  if (email) nextState.email = email;

  // Check price/cost questions
  if (/(price|cost|rate|charge|kitna|kiti|किंमत|दर|कितना|खर्च)/i.test(lower) && nextState.step !== 'budget') {
    const llmReply = await tryLLMResponse([...history, { role: 'user', content: userText }], nextState, lang);
    return {
      reply: llmReply || t.noPrices,
      action: 'reply',
      state: nextState,
      language: lang,
      quickReplies: nextState.destination
        ? ['Plan this trip', 'Show packages', 'Talk on WhatsApp']
        : ['Pachmarhi', 'Himachal Pradesh', 'Kashmir', 'Konkan'],
    };
  }

  // Handle package exploration queries
  if (mentionedDest && !nextState.dates && nextState.step === 'start') {
    nextState.step = 'dates';
    if (mentionedDest === 'Customized Tour') {
      return {
        reply: t.askDates,
        action: 'reply',
        state: nextState,
        language: lang,
        quickReplies: ['Next Month', 'Next Weekend', 'Summer Holiday'],
      };
    }
    const pkgList = formatPackagesForDestination(mentionedDest);
    return {
      reply: t.packagesIntro(mentionedDest, pkgList),
      action: 'reply',
      state: nextState,
      language: lang,
      quickReplies: catalog.packages
        .filter((p) => p.destination === mentionedDest)
        .map((p) => p.name)
        .slice(0, 4),
    };
  }

  if (/(package|packages|list|all|tour|पॅकेज|पैकेज)/i.test(lower) && !nextState.destination) {
    return {
      reply: t.allPackagesSummary,
      action: 'reply',
      state: nextState,
      language: lang,
      quickReplies: ['Pachmarhi', 'Himachal Pradesh', 'Kashmir', 'Konkan'],
    };
  }

  // Step-by-step slot filling
  if (!nextState.destination) {
    nextState.step = 'destination';
    const llmReply = await tryLLMResponse([...history, { role: 'user', content: userText }], nextState, lang);
    return {
      reply: llmReply || t.askDestination,
      action: 'reply',
      state: nextState,
      language: lang,
      quickReplies: ['Pachmarhi', 'Himachal Pradesh', 'Kashmir', 'Konkan', 'Customized Tour'],
    };
  }

  if (!nextState.dates) {
    if (nextState.step === 'dates' && userText.length >= 3 && !mentionedPkg && !mentionedDest) {
      nextState.dates = userText;
      nextState.step = 'travellers';
      return {
        reply: t.askTravellers,
        action: 'reply',
        state: nextState,
        language: lang,
        quickReplies: ['2 Adults', '2 Adults, 2 Children', '4 Adults', '6+ Group'],
      };
    }
    nextState.step = 'dates';
    return {
      reply: t.askDates,
      action: 'reply',
      state: nextState,
      language: lang,
      quickReplies: ['This Month', 'Next Month', 'Flexible Dates'],
    };
  }

  if (nextState.adults === null) {
    const parsed = extractTravellers(userText);
    if (parsed) {
      nextState.adults = parsed.adults;
      nextState.children = parsed.children;
      nextState.step = 'budget';
      return {
        reply: t.askBudget,
        action: 'reply',
        state: nextState,
        language: lang,
        quickReplies: ['Under ₹15,000/person', '₹15,000–₹30,000/person', '₹30,000+/person', 'Flexible'],
      };
    }
    nextState.step = 'travellers';
    return {
      reply: t.askTravellers,
      action: 'reply',
      state: nextState,
      language: lang,
      quickReplies: ['2 Adults', '2 Adults, 1 Child', '4 Adults'],
    };
  }

  if (!nextState.budget) {
    if (nextState.step === 'budget' && userText.length >= 2) {
      nextState.budget = userText;
      nextState.step = 'contact';
      return {
        reply: t.askContact,
        action: 'reply',
        state: nextState,
        language: lang,
        quickReplies: [],
      };
    }
    nextState.step = 'budget';
    return {
      reply: t.askBudget,
      action: 'reply',
      state: nextState,
      language: lang,
      quickReplies: ['Under ₹15,000/person', '₹15,000–₹30,000/person', 'Flexible'],
    };
  }

  if (!nextState.mobile || !nextState.fullName) {
    if (phone) {
      const cleanedName = userText
        .replace(/(?:\+91[\s-]?)?[6-9]\d{9}/g, '')
        .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '')
        .replace(/[,|-]/g, ' ')
        .trim();
      if (cleanedName.length >= 2) {
        nextState.fullName = cleanedName;
      }
    } else if (nextState.step === 'contact' && userText.length >= 2 && !/\d{6,}/.test(userText)) {
      nextState.fullName = userText;
    }

    if (!nextState.mobile || !nextState.fullName) {
      nextState.step = 'contact';
      return {
        reply: nextState.fullName && !nextState.mobile ? t.invalidPhone : t.askContact,
        action: 'reply',
        state: nextState,
        language: lang,
        quickReplies: [],
      };
    }
  }

  // All required fields collected -> show confirmation summary
  nextState.awaitingConfirmation = true;
  nextState.step = 'confirm';
  return {
    reply: t.summaryPrompt(nextState),
    action: 'awaiting_confirmation',
    state: nextState,
    language: lang,
    quickReplies: ['Confirm', 'Edit Details'],
  };
}

export function getSubmittedMessage(lang, referenceNumber, emailResult) {
  const t = TEXT[lang] || TEXT.en;
  const emailNote = emailResult.delivered
    ? lang === 'mr'
      ? 'तुमचा तपशील आमच्या ईमेलवर (bhatkantitoursnagpur@gmail.com) पाठवला गेला आहे.'
      : lang === 'hi'
        ? 'आपका विवरण हमारे ईमेल (bhatkantitoursnagpur@gmail.com) पर भेज दिया गया है।'
        : 'Your enquiry details have been emailed to bhatkantitoursnagpur@gmail.com.'
    : lang === 'mr'
      ? 'तुमची नोंद सुरक्षित जतन झाली आहे.'
      : lang === 'hi'
        ? 'आपकी जानकारी सुरक्षित रूप से सहेज ली गई है।'
        : 'Your enquiry is safely recorded in our system.';
  return t.submitted(referenceNumber, emailNote);
}
