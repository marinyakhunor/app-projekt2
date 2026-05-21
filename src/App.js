import { useState, useEffect, useCallback, useRef } from "react";

// ═══════════════════════════════════════════════════════════════
//  EVERYDAY AI – Your free AI companion for work & daily life
//  Uses Puter.js (free for devs, user-pays model) for:
//    • Text  → puter.ai.chat()
//    • Image → puter.ai.txt2img()
//    • Video → puter.ai.txt2vid()
//    • Voice → puter.ai.txt2speech()
// ═══════════════════════════════════════════════════════════════

function usePuter() {
  const [state, setState] = useState({ready:!!window.puter, error:false});
  useEffect(() => {
    if (window.puter) { setState({ready:true, error:false}); return; }
    const s = document.createElement("script");
    s.src = "https://js.puter.com/v2/";
    s.onload = () => setState({ready:true, error:false});
    s.onerror = () => setState({ready:false, error:true});
    document.head.appendChild(s);
  }, []);
  return state;
}

/* ─── AI SERVICE WRAPPERS (all free via Puter.js) ───────────── */
const aiText = async (prompt, opts = {}) => {
  if (!window.puter) throw new Error("Puter.js not ready");
  const resp = await window.puter.ai.chat(prompt, {
    model: opts.model || "gpt-4o-mini",
    ...opts,
  });
  if (typeof resp === "string") return resp;
  if (resp?.message?.content) return resp.message.content;
  if (resp?.text) return resp.text;
  return String(resp);
};

const aiImage = async (prompt, opts = {}) => {
  if (!window.puter) throw new Error("Puter.js not ready");
  const img = await window.puter.ai.txt2img(prompt, {
    model: opts.model || "dall-e-3",
    quality: opts.quality || "standard",
    ...opts,
  });
  return img?.src || img;
};

const aiVideo = async (prompt, opts = {}) => {
  if (!window.puter) throw new Error("Puter.js not ready");
  const vid = await window.puter.ai.txt2vid(prompt, {
    model: opts.model || "wan-ai/wan2.2-t2v-a14b",
    ...opts,
  });
  return vid?.src || vid;
};

const aiSpeech = async (text, opts = {}) => {
  if (!window.puter) throw new Error("Puter.js not ready");
  const audio = await window.puter.ai.txt2speech(text, {
    model: opts.model || "tts-1",
    voice: opts.voice || "alloy",
    ...opts,
  });
  return audio?.src || audio;
};

/* ─── CONFIGURATION ──────────────────────────────────────────── */
const LANGUAGES = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "hu", label: "Magyar", flag: "🇭🇺" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
  { code: "it", label: "Italiano", flag: "🇮🇹" },
];

const TOOLS = [
  { id: "marketing", icon: "📢", color: "#f0c040" },
  { id: "visuals",   icon: "🎨", color: "#ff6b6b" },
  { id: "writer",    icon: "✍️", color: "#4ecdc4" },
  { id: "kitchen",   icon: "🍳", color: "#e07020" },
  { id: "fitness",   icon: "💪", color: "#45b7d1" },
  { id: "travel",    icon: "✈️", color: "#96ceb4" },
  { id: "study",     icon: "📚", color: "#d4a5a5" },
  { id: "life",      icon: "🧭", color: "#9b59b6" },
  { id: "stories",   icon: "📖", color: "#f7dc6f" },
  { id: "video",     icon: "🎬", color: "#e74c3c" },
];

const HISTORY_KEY = "everydayai_history_v2";

/* ─── TRANSLATIONS ───────────────────────────────────────────── */
const T = {
  en: {
    appName: "EverydayAI",
    appTagline: "Your free AI companion for work & daily life",
    history: "📂 History",
    historyEmpty: "No saved items yet.",
    historyClear: "🗑 Clear history",
    createFirst: "+ Create your first item",
    loading: "⟳ Generating...",
    loadingSub: "AI is working on it",
    error: "Something went wrong. Please try again!",
    retry: "↺ Retry",
    copy: "📋 Copy",
    download: "⬇ Download",
    share: "Share",
    new: "New",
    surprise: "🎲 Surprise me",
    readAloud: "🔊 Read aloud",
    stopAudio: "⏹ Stop",
    tools: {
      marketing: { title: "Marketing", desc: "Ads, posts & product visuals" },
      visuals:   { title: "Visual Creator", desc: "Art, wallpapers & avatars" },
      writer:    { title: "Writing", desc: "Emails, letters & captions" },
      kitchen:   { title: "Kitchen", desc: "Recipes & meal plans" },
      fitness:   { title: "Fitness", desc: "Workouts & wellness" },
      travel:    { title: "Travel", desc: "Trips & itineraries" },
      study:     { title: "Study", desc: "Learn & understand" },
      life:      { title: "Life Helper", desc: "Decisions & daily tips" },
      stories:   { title: "Stories & Audio", desc: "Tales, poems & voice" },
      video:     { title: "Video", desc: "AI video clips" },
    },
    /* Marketing */
    mktProduct: "Product / Service *",
    mktProductPh: "E.g. Handmade leather bag, Online yoga course...",
    mktDesc: "Description (recommended)",
    mktDescPh: "Target audience, benefits, mood, unique features...",
    mktSlogan: "Slogan / Key message (optional)",
    mktStyle: "Design style",
    mktFormat: "Format",
    mktGenerate: "✦ Generate marketing kit",
    mktGenerating: "Generating campaign...",
    mktHeadline: "Headline",
    mktSub: "Subheadline",
    mktBody: "Body",
    mktCta: "Call to action",
    mktHashtags: "Hashtags",
    mktPalette: "Color palette",
    mktVariations: "Image variations – click to select",
    mktPng: "⬇ Export PNG",
    mktCopyPrompt: "📋 Copy image prompt",
    mktRegen: "↺ Regenerate",
    mktNew: "+ New campaign",
    styleNames: { modern:"Modern", bold:"Bold", elegant:"Elegant", playful:"Playful", corporate:"Corporate" },
    styleDescs: { modern:"Clean, minimal", bold:"Strong, vivid", elegant:"Luxury, refined", playful:"Fun, youthful", corporate:"Professional" },
    formats: [
      {id:"instagram",label:"Instagram post",size:"1080×1080",icon:"📸"},
      {id:"facebook",label:"Facebook ad",size:"1200×628",icon:"📘"},
      {id:"story",label:"Story / Reel",size:"1080×1920",icon:"📱"},
      {id:"flyer",label:"Digital flyer",size:"A4",icon:"📄"},
    ],
    mktPrompt: (product, desc, slogan, style, format) =>
      `You are a senior marketing creative. Create a JSON campaign for:
Product: ${product}
${desc?`Description: ${desc}`:""}
${slogan?`Slogan: ${slogan}`:""}
Format: ${format}
Style: ${style}
Return ONLY JSON:
{"headline":"max 8 words","subheadline":"max 15 words","body":"2-3 sentences","cta":"max 4 words","hashtags":["tag1","tag2","tag3","tag4","tag5"],"colorScheme":{"primary":"#hex","secondary":"#hex","accent":"#hex","text":"#hex","background":"#hex"},"imagePrompt":"Detailed DALL-E 3 prompt in English: professional marketing photo, photorealistic, NO text, NO watermark"}`,

    /* Visuals */
    visPrompt: "Describe your image",
    visPromptPh: "A cyberpunk cat riding a motorcycle in Tokyo rain...",
    visStyle: "Art style",
    visStyles: [
      {id:"photo",label:"Photorealistic"},
      {id:"anime",label:"Anime / Manga"},
      {id:"oil",label:"Oil Painting"},
      {id:"3d",label:"3D Render"},
      {id:"pixel",label:"Pixel Art"},
      {id:"watercolor",label:"Watercolor"},
    ],
    visRatio: "Aspect ratio",
    visRatios: [
      {id:"1:1",label:"Square",w:1024,h:1024},
      {id:"16:9",label:"Landscape",w:1024,h:576},
      {id:"9:16",label:"Portrait",w:576,h:1024},
      {id:"21:9",label:"Ultrawide",w:1024,h:440},
    ],
    visGenerate: "🎨 Generate images",
    visGenerating: "Painting...",
    visModel: "AI Image model",
    visModels: [
      {id:"dall-e-3",label:"DALL-E 3"},
      {id:"flux-schnell",label:"Flux Schnell"},
      {id:"gpt-image-1",label:"GPT Image"},
    ],

    /* Writer */
    wriType: "What are you writing?",
    wriTypes: [
      {id:"email",label:"Email / Letter"},
      {id:"social",label:"Social media caption"},
      {id:"bio",label:"Bio / About me"},
      {id:"message",label:"Text message"},
      {id:"formal",label:"Formal letter"},
    ],
    wriTone: "Tone",
    wriTones: [
      {id:"professional",label:"Professional"},
      {id:"casual",label:"Casual / Friendly"},
      {id:"funny",label:"Funny / Witty"},
      {id:"romantic",label:"Romantic"},
      {id:"apologetic",label:"Apologetic"},
      {id:"persuasive",label:"Persuasive"},
    ],
    wriTopic: "Topic / Context",
    wriTopicPh: "E.g. Requesting vacation days, Apologizing for being late...",
    wriDetails: "Key details to include",
    wriDetailsPh: "Names, dates, specific points...",
    wriGenerate: "✍️ Write for me",
    wriGenerating: "Writing...",

    /* Kitchen */
    kitIngredients: "What ingredients do you have?",
    kitIngredientsPh: "Eggs, spinach, feta cheese, tomato...",
    kitMeal: "Meal type",
    kitMeals: [
      {id:"breakfast",label:"Breakfast"},
      {id:"lunch",label:"Lunch"},
      {id:"dinner",label:"Dinner"},
      {id:"snack",label:"Snack"},
      {id:"dessert",label:"Dessert"},
      {id:"drink",label:"Cocktail / Drink"},
    ],
    kitDiet: "Dietary notes",
    kitDiets: [
      {id:"none",label:"None"},
      {id:"vegetarian",label:"Vegetarian"},
      {id:"vegan",label:"Vegan"},
      {id:"keto",label:"Keto / Low-carb"},
      {id:"glutenfree",label:"Gluten-free"},
    ],
    kitTime: "Time available (minutes)",
    kitTimePh: "30",
    kitGenerate: "🍳 Create recipe",
    kitGenerating: "Cooking up ideas...",
    kitImage: "Generate dish photo",

    /* Fitness */
    fitType: "Activity",
    fitTypes: [
      {id:"workout",label:"Workout routine"},
      {id:"yoga",label:"Yoga / Stretching"},
      {id:"meditation",label:"Meditation guide"},
      {id:"sleep",label:"Sleep story"},
    ],
    fitLevel: "Level",
    fitLevels: [
      {id:"beginner",label:"Beginner"},
      {id:"intermediate",label:"Intermediate"},
      {id:"advanced",label:"Advanced"},
    ],
    fitDuration: "Duration (minutes)",
    fitDurationPh: "20",
    fitFocus: "Focus area / Goal",
    fitFocusPh: "E.g. Core strength, Stress relief, Better sleep...",
    fitGenerate: "💪 Generate",
    fitGenerating: "Preparing your routine...",

    /* Travel */
    travDest: "Destination *",
    travDestPh: "E.g. Kyoto, Barcelona, Bali...",
    travDays: "Days",
    travDaysPh: "3",
    travBudget: "Budget style",
    travBudgets: [
      {id:"budget",label:"Budget / Backpacker"},
      {id:"moderate",label:"Moderate"},
      {id:"luxury",label:"Luxury"},
    ],
    travInterests: "Interests",
    travInterestList: [
      {id:"food",label:"Food & Dining"},
      {id:"culture",label:"Culture & History"},
      {id:"nature",label:"Nature & Hikes"},
      {id:"nightlife",label:"Nightlife"},
      {id:"relax",label:"Relaxation"},
      {id:"adventure",label:"Adventure"},
    ],
    travGenerate: "✈️ Plan trip",
    travGenerating: "Planning your adventure...",
    travItinerary: "Itinerary",
    travPack: "Packing list",
    travTips: "Local tips",

    /* Study */
    studyMode: "Mode",
    studyModes: [
      {id:"explain",label:"Explain like I'm 5"},
      {id:"flashcards",label:"Flashcards"},
      {id:"quiz",label:"Quiz me"},
      {id:"summarize",label:"Summarize text"},
      {id:"code",label:"Explain code / Debug"},
    ],
    studyTopic: "Topic or text to analyze",
    studyTopicPh: "Paste text, code, or describe a concept...",
    studySubject: "Subject (optional)",
    studySubjectPh: "Physics, History, JavaScript...",
    studyGenerate: "📚 Study now",
    studyGenerating: "Learning...",

    /* Life Helper */
    lifeType: "Tool",
    lifeTypes: [
      {id:"proscons",label:"Pros & Cons"},
      {id:"decide",label:"Decision maker"},
      {id:"compare",label:"Compare options"},
      {id:"tip",label:"Daily life tip"},
    ],
    lifeTopic: "Topic / Question",
    lifeTopicPh: "E.g. Should I buy an electric car?",
    lifeOptionA: "Option A",
    lifeOptionB: "Option B",
    lifeGenerate: "🧭 Analyze",
    lifeGenerating: "Thinking...",
    lifeRoll: "🎲 Roll the dice",

    /* Stories & Audio */
    storyType: "Type",
    storyTypes: [
      {id:"bedtime",label:"Bedtime story"},
      {id:"poem",label:"Poem"},
      {id:"joke",label:"Joke"},
      {id:"trivia",label:"Trivia question"},
      {id:"motivation",label:"Motivational speech"},
    ],
    storyTheme: "Theme / Audience",
    storyThemePh: "E.g. A brave little fox, Space adventure, Office humor...",
    storyLength: "Length",
    storyLengths: [
      {id:"short",label:"Short"},
      {id:"medium",label:"Medium"},
      {id:"long",label:"Long"},
    ],
    storyGenerate: "📖 Create",
    storyGenerating: "Imagining...",
    storyVoice: "Voice",
    storyVoices: [
      {id:"alloy",label:"Alloy"},
      {id:"echo",label:"Echo"},
      {id:"fable",label:"Fable"},
      {id:"onyx",label:"Onyx"},
      {id:"nova",label:"Nova"},
      {id:"shimmer",label:"Shimmer"},
    ],

    /* Video */
    vidProduct: "What is the video about?",
    vidProductPh: "E.g. My friend's birthday party, New coffee shop...",
    vidStyle: "Video style",
    vidStyles: [
      {id:"cinematic",label:"Cinematic",desc:"Movie-like, dramatic lighting"},
      {id:"social",label:"Social Media",desc:"Dynamic, fast-paced, trendy"},
      {id:"product",label:"Product Showcase",desc:"Clean studio, focus on subject"},
      {id:"lifestyle",label:"Lifestyle",desc:"People, emotions, natural moments"},
    ],
    vidModel: "AI Model",
    vidModels: [
      {id:"wan-ai/wan2.2-t2v-a14b",label:"Wan 2.2",badge:"⚡ Fast"},
      {id:"bytedance/seedance-1.0-lite",label:"Seedance Lite",badge:"🎬 Smooth"},
      {id:"bytedance/seedance-1.0-pro",label:"Seedance Pro",badge:"✨ Quality"},
    ],
    vidGenerate: "🎬 Generate Video",
    vidGenerating: "Generating video...",
    vidReady: "✅ Video ready!",
    vidError: "⚠️ Video failed. Try again.",
    vidDownload: "⬇ Download video",
    vidNote: "⚠️ Video generation takes 1-3 minutes via Puter.js (users cover their own AI costs).",
  },

  /* ─── HUNGARIAN ─────────────────────────────────────────────── */
  hu: {
    appName: "EverydayAI",
    appTagline: "Ingyenes AI társ a munkához és mindennapokhoz",
    history: "📂 Előzmények",
    historyEmpty: "Még nincsenek mentett elemek.",
    historyClear: "🗑 Előzmények törlése",
    createFirst: "+ Első elem létrehozása",
    loading: "⟳ Generálás...",
    loadingSub: "Az AI dolgozik rajta",
    error: "Valami hiba történt. Próbáld újra!",
    retry: "↺ Újra",
    copy: "📋 Másolás",
    download: "⬇ Letöltés",
    share: "Megosztás",
    new: "Új",
    surprise: "🎲 Meglepetés",
    readAloud: "🔊 Felolvasás",
    stopAudio: "⏹ Leállítás",
    tools: {
      marketing: { title: "Marketing", desc: "Hirdetések, posztok" },
      visuals:   { title: "Képgenerátor", desc: "Művészet, háttérképek" },
      writer:    { title: "Írás", desc: "E-mailek, levelek" },
      kitchen:   { title: "Konyha", desc: "Receptek, menük" },
      fitness:   { title: "Fitnesz", desc: "Edzések, wellness" },
      travel:    { title: "Utazás", desc: "Útiterv, tippek" },
      study:     { title: "Tanulás", desc: "Magyarázat, kvízek" },
      life:      { title: "Életsegéd", desc: "Döntések, tippek" },
      stories:   { title: "Történetek", desc: "Mesék, versek, hang" },
      video:     { title: "Videó", desc: "AI videók" },
    },
    mktProduct: "Termék / Szolgáltatás *",
    mktProductPh: "Pl. Kézzel készített bőrtáska...",
    mktDesc: "Leírás (ajánlott)",
    mktDescPh: "Célközönség, előnyök, hangulat...",
    mktSlogan: "Szlogen (opcionális)",
    mktStyle: "Design stílus",
    mktFormat: "Formátum",
    mktGenerate: "✦ Marketing készlet",
    mktGenerating: "Kampány generálása...",
    mktHeadline: "Főcím",
    mktSub: "Alcím",
    mktBody: "Szöveg",
    mktCta: "Cselekvésre felhívás",
    mktHashtags: "Hashtag-ek",
    mktPalette: "Színpaletta",
    mktVariations: "Kép variációk",
    mktPng: "⬇ PNG letöltés",
    mktCopyPrompt: "📋 Prompt másolása",
    mktRegen: "↺ Újra",
    mktNew: "+ Új kampány",
    styleNames: { modern:"Modern", bold:"Merész", elegant:"Elegáns", playful:"Játékos", corporate:"Üzleti" },
    styleDescs: { modern:"Tiszta, minimális", bold:"Erős, élénk", elegant:"Luxus", playful:"Vidám", corporate:"Professzionális" },
    formats: [
      {id:"instagram",label:"Instagram poszt",size:"1080×1080",icon:"📸"},
      {id:"facebook",label:"Facebook hirdetés",size:"1200×628",icon:"📘"},
      {id:"story",label:"Story / Reel",size:"1080×1920",icon:"📱"},
      {id:"flyer",label:"Digitális szórólap",size:"A4",icon:"📄"},
    ],
    mktPrompt: (product, desc, slogan, style, format) =>
      `Szakértő marketinges vagy. Készíts JSON kampányt:
Termék: ${product}
${desc?`Leírás: ${desc}`:""}
${slogan?`Szlogen: ${slogan}`:""}
Formátum: ${format}
Stílus: ${style}
Csak JSON:
{"headline":"max 8 szó","subheadline":"max 15 szó","body":"2-3 mondat","cta":"max 4 szó","hashtags":["tag1","tag2","tag3","tag4","tag5"],"colorScheme":{"primary":"#hex","secondary":"#hex","accent":"#hex","text":"#hex","background":"#hex"},"imagePrompt":"Részletes DALL-E 3 prompt angolul: professzionális marketingkép, fotorealisztikus, NINCS szöveg"}`,
    visPrompt: "Írd le a képet",
    visPromptPh: "Egy cyberpunk macska motoron Tokió esőjében...",
    visStyle: "Művészeti stílus",
    visStyles: [
      {id:"photo",label:"Fotorealisztikus"},
      {id:"anime",label:"Anime / Manga"},
      {id:"oil",label:"Olajfestmény"},
      {id:"3d",label:"3D render"},
      {id:"pixel",label:"Pixel art"},
      {id:"watercolor",label:"Akvarell"},
    ],
    visRatio: "Képarány",
    visRatios: [
      {id:"1:1",label:"Négyzet",w:1024,h:1024},
      {id:"16:9",label:"Fekvő",w:1024,h:576},
      {id:"9:16",label:"Álló",w:576,h:1024},
      {id:"21:9",label:"Ultrawide",w:1024,h:440},
    ],
    visGenerate: "🎨 Képek generálása",
    visGenerating: "Festés...",
    visModel: "AI kép modell",
    visModels: [
      {id:"dall-e-3",label:"DALL-E 3"},
      {id:"flux-schnell",label:"Flux Schnell"},
      {id:"gpt-image-1",label:"GPT Image"},
    ],
    wriType: "Mit írsz?",
    wriTypes: [
      {id:"email",label:"E-mail / Levél"},
      {id:"social",label:"Közösségi média"},
      {id:"bio",label:"Bemutatkozás"},
      {id:"message",label:"Üzenet"},
      {id:"formal",label:"Hivatalos levél"},
    ],
    wriTone: "Hangvétel",
    wriTones: [
      {id:"professional",label:"Professzionális"},
      {id:"casual",label:"Baráti"},
      {id:"funny",label:"Vicces"},
      {id:"romantic",label:"Romantikus"},
      {id:"apologetic",label:"Bocsánatkérő"},
      {id:"persuasive",label:"Meggyőző"},
    ],
    wriTopic: "Téma / Kontextus",
    wriTopicPh: "Pl. Szabadságkérés, Késés miatti bocsánatkérés...",
    wriDetails: "Fontos részletek",
    wriDetailsPh: "Nevek, dátumok, konkrét pontok...",
    wriGenerate: "✍️ Írd meg",
    wriGenerating: "Írás...",
    kitIngredients: "Milyen alapanyagaid vannak?",
    kitIngredientsPh: "Tojás, spenót, feta, paradicsom...",
    kitMeal: "Étkezés típusa",
    kitMeals: [
      {id:"breakfast",label:"Reggeli"},
      {id:"lunch",label:"Ebéd"},
      {id:"dinner",label:"Vacsora"},
      {id:"snack",label:"Nasi"},
      {id:"dessert",label:"Desszert"},
      {id:"drink",label:"Ital / Koktél"},
    ],
    kitDiet: "Diéta",
    kitDiets: [
      {id:"none",label:"Nincs"},
      {id:"vegetarian",label:"Vegetáriánus"},
      {id:"vegan",label:"Vegán"},
      {id:"keto",label:"Keto"},
      {id:"glutenfree",label:"Gluténmentes"},
    ],
    kitTime: "Rendelkezésre álló idő (perc)",
    kitTimePh: "30",
    kitGenerate: "🍳 Recept készítés",
    kitGenerating: "Receptek generálása...",
    kitImage: "Kép a ételről",
    fitType: "Tevékenység",
    fitTypes: [
      {id:"workout",label:"Edzés"},
      {id:"yoga",label:"Jóga / Nyújtás"},
      {id:"meditation",label:"Meditáció"},
      {id:"sleep",label:"Altató mese"},
    ],
    fitLevel: "Szint",
    fitLevels: [
      {id:"beginner",label:"Kezdő"},
      {id:"intermediate",label:"Középhaladó"},
      {id:"advanced",label:"Haladó"},
    ],
    fitDuration: "Időtartam (perc)",
    fitDurationPh: "20",
    fitFocus: "Fókusz / Cél",
    fitFocusPh: "Pl. Core erő, Stresszoldás, Jobb alvás...",
    fitGenerate: "💪 Generálás",
    fitGenerating: "Rutin készítése...",
    travDest: "Úticél *",
    travDestPh: "Pl. Kyoto, Barcelona, Bali...",
    travDays: "Napok",
    travDaysPh: "3",
    travBudget: "Költségvetés",
    travBudgets: [
      {id:"budget",label:"Budget / Hátizsákos"},
      {id:"moderate",label:"Közepes"},
      {id:"luxury",label:"Luxus"},
    ],
    travInterests: "Érdeklődési körök",
    travInterestList: [
      {id:"food",label:"Gasztronómia"},
      {id:"culture",label:"Kultúra / Történelem"},
      {id:"nature",label:"Természet / Túra"},
      {id:"nightlife",label:"Éjszakai élet"},
      {id:"relax",label:"Kikapcsolódás"},
      {id:"adventure",label:"Kaland"},
    ],
    travGenerate: "✈️ Utazás tervezés",
    travGenerating: "Útiterv készítése...",
    travItinerary: "Útiterv",
    travPack: "Csomagolási lista",
    travTips: "Helyi tippek",
    studyMode: "Mód",
    studyModes: [
      {id:"explain",label:"Magyarázd el egyszerűen"},
      {id:"flashcards",label:"Flashcard-ok"},
      {id:"quiz",label:"Kvíz"},
      {id:"summarize",label:"Összefoglalás"},
      {id:"code",label:"Kód magyarázat"},
    ],
    studyTopic: "Téma vagy szöveg",
    studyTopicPh: "Illeszd be a szöveget vagy írd le a fogalmat...",
    studySubject: "Tantárgy (opcionális)",
    studySubjectPh: "Fizika, Történelem, JavaScript...",
    studyGenerate: "📚 Tanulás",
    studyGenerating: "Tanulás...",
    lifeType: "Eszköz",
    lifeTypes: [
      {id:"proscons",label:"Előnyök és hátrányok"},
      {id:"decide",label:"Döntéshozó"},
      {id:"compare",label:"Összehasonlítás"},
      {id:"tip",label:"Élettipp"},
    ],
    lifeTopic: "Téma / Kérdés",
    lifeTopicPh: "Pl. Vegyek elektromos autót?",
    lifeOptionA: "A lehetőség",
    lifeOptionB: "B lehetőség",
    lifeGenerate: "🧭 Elemzés",
    lifeGenerating: "Gondolkodás...",
    lifeRoll: "🎲 Dobj a kockával",
    storyType: "Típus",
    storyTypes: [
      {id:"bedtime",label:"Altató mese"},
      {id:"poem",label:"Vers"},
      {id:"joke",label:"Vicc"},
      {id:"trivia",label:"Kvíz kérdés"},
      {id:"motivation",label:"Motivációs beszéd"},
    ],
    storyTheme: "Téma / Célközönség",
    storyThemePh: "Pl. Egy bátor kis róka, Űrkaland...",
    storyLength: "Hossz",
    storyLengths: [
      {id:"short",label:"Rövid"},
      {id:"medium",label:"Közepes"},
      {id:"long",label:"Hosszú"},
    ],
    storyGenerate: "📖 Készítés",
    storyGenerating: "Képzelet...",
    storyVoice: "Hang",
    storyVoices: [
      {id:"alloy",label:"Alloy"},
      {id:"echo",label:"Echo"},
      {id:"fable",label:"Fable"},
      {id:"onyx",label:"Onyx"},
      {id:"nova",label:"Nova"},
      {id:"shimmer",label:"Shimmer"},
    ],
    vidProduct: "Miről szóljon a videó?",
    vidProductPh: "Pl. Barátom szülinapi bulija, Új kávézó...",
    vidStyle: "Videó stílus",
    vidStyles: [
      {id:"cinematic",label:"Filmszerű",desc:"Drámai világítás"},
      {id:"social",label:"Social Media",desc:"Dinamikus, trendi"},
      {id:"product",label:"Termékbemutató",desc:"Stúdió, fókusz a tárgyon"},
      {id:"lifestyle",label:"Lifestyle",desc:"Emberek, érzelmek"},
    ],
    vidModel: "AI Modell",
    vidModels: [
      {id:"wan-ai/wan2.2-t2v-a14b",label:"Wan 2.2",badge:"⚡ Gyors"},
      {id:"bytedance/seedance-1.0-lite",label:"Seedance Lite",badge:"🎬 Sima"},
      {id:"bytedance/seedance-1.0-pro",label:"Seedance Pro",badge:"✨ Minőség"},
    ],
    vidGenerate: "🎬 Videó generálás",
    vidGenerating: "Videó generálása...",
    vidReady: "✅ Videó kész!",
    vidError: "⚠️ Videó generálása sikertelen.",
    vidDownload: "⬇ Videó letöltése",
    vidNote: "⚠️ A videó generálás 1-3 percig tart. Puter.js User-Pays modell.",
  },

  /* ─── SPANISH ───────────────────────────────────────────────── */
  es: {
    appName: "EverydayAI",
    appTagline: "Tu compañero de IA gratuito para trabajo y vida",
    history: "📂 Historial",
    historyEmpty: "Sin elementos guardados.",
    historyClear: "🗑 Borrar historial",
    createFirst: "+ Crear primer elemento",
    loading: "⟳ Generando...",
    loadingSub: "La IA está trabajando",
    error: "Algo salió mal. ¡Inténtalo de nuevo!",
    retry: "↺ Reintentar",
    copy: "📋 Copiar",
    download: "⬇ Descargar",
    share: "Compartir",
    new: "Nuevo",
    surprise: "🎲 Sorpréndeme",
    readAloud: "🔊 Leer en voz alta",
    stopAudio: "⏹ Detener",
    tools: {
      marketing: { title: "Marketing", desc: "Anuncios y publicaciones" },
      visuals:   { title: "Visuales", desc: "Arte, fondos, avatares" },
      writer:    { title: "Escritura", desc: "Correos, cartas, bios" },
      kitchen:   { title: "Cocina", desc: "Recetas y menús" },
      fitness:   { title: "Fitness", desc: "Rutinas y bienestar" },
      travel:    { title: "Viajes", desc: "Itinerarios y consejos" },
      study:     { title: "Estudio", desc: "Aprender y entender" },
      life:      { title: "Vida", desc: "Decisiones y consejos" },
      stories:   { title: "Historias", desc: "Cuentos, poemas, voz" },
      video:     { title: "Vídeo", desc: "Clips de IA" },
    },
    mktProduct: "Producto / Servicio *",
    mktProductPh: "Ej. Bolso artesanal, Curso de yoga...",
    mktDesc: "Descripción (recomendado)",
    mktDescPh: "Público, beneficios, ambiente...",
    mktSlogan: "Eslogan (opcional)",
    mktStyle: "Estilo",
    mktFormat: "Formato",
    mktGenerate: "✦ Generar kit",
    mktGenerating: "Generando campaña...",
    mktHeadline: "Titular",
    mktSub: "Subtítulo",
    mktBody: "Texto",
    mktCta: "Llamada a la acción",
    mktHashtags: "Hashtags",
    mktPalette: "Paleta",
    mktVariations: "Variaciones",
    mktPng: "⬇ Descargar PNG",
    mktCopyPrompt: "📋 Copiar prompt",
    mktRegen: "↺ Regenerar",
    mktNew: "+ Nuevo",
    styleNames: { modern:"Moderno", bold:"Atrevido", elegant:"Elegante", playful:"Divertido", corporate:"Corporativo" },
    styleDescs: { modern:"Limpio", bold:"Fuerte", elegant:"Lujo", playful:"Alegre", corporate:"Profesional" },
    formats: [
      {id:"instagram",label:"Instagram",size:"1080×1080",icon:"📸"},
      {id:"facebook",label:"Facebook",size:"1200×628",icon:"📘"},
      {id:"story",label:"Story",size:"1080×1920",icon:"📱"},
      {id:"flyer",label:"Folleto",size:"A4",icon:"📄"},
    ],
    mktPrompt: (product, desc, slogan, style, format) =>
      `Eres un creativo senior. Crea JSON para:
Producto: ${product}
${desc?`Descripción: ${desc}`:""}
${slogan?`Eslogan: ${slogan}`:""}
Formato: ${format}
Estilo: ${style}
Solo JSON:
{"headline":"máx 8 palabras","subheadline":"máx 15","body":"2-3 frases","cta":"máx 4","hashtags":["t1","t2","t3","t4","t5"],"colorScheme":{"primary":"#hex","secondary":"#hex","accent":"#hex","text":"#hex","background":"#hex"},"imagePrompt":"Prompt DALL-E 3 en inglés: foto profesional, sin texto"}`,
    visPrompt: "Describe tu imagen",
    visPromptPh: "Un gato cyberpunk en moto bajo lluvia en Tokio...",
    visStyle: "Estilo artístico",
    visStyles: [
      {id:"photo",label:"Fotorealista"},
      {id:"anime",label:"Anime"},
      {id:"oil",label:"Óleo"},
      {id:"3d",label:"3D"},
      {id:"pixel",label:"Pixel Art"},
      {id:"watercolor",label:"Acuarela"},
    ],
    visRatio: "Proporción",
    visRatios: [
      {id:"1:1",label:"Cuadrado",w:1024,h:1024},
      {id:"16:9",label:"Apaisado",w:1024,h:576},
      {id:"9:16",label:"Vertical",w:576,h:1024},
      {id:"21:9",label:"Ultrawide",w:1024,h:440},
    ],
    visGenerate: "🎨 Generar",
    visGenerating: "Pintando...",
    visModel: "Modelo",
    visModels: [
      {id:"dall-e-3",label:"DALL-E 3"},
      {id:"flux-schnell",label:"Flux Schnell"},
      {id:"gpt-image-1",label:"GPT Image"},
    ],
    wriType: "¿Qué escribes?",
    wriTypes: [
      {id:"email",label:"Correo / Carta"},
      {id:"social",label:"Red social"},
      {id:"bio",label:"Biografía"},
      {id:"message",label:"Mensaje"},
      {id:"formal",label:"Carta formal"},
    ],
    wriTone: "Tono",
    wriTones: [
      {id:"professional",label:"Profesional"},
      {id:"casual",label:"Casual"},
      {id:"funny",label:"Gracioso"},
      {id:"romantic",label:"Romántico"},
      {id:"apologetic",label:"Apologetico"},
      {id:"persuasive",label:"Persuasivo"},
    ],
    wriTopic: "Tema / Contexto",
    wriTopicPh: "Ej. Pedir vacaciones, Disculparse por llegar tarde...",
    wriDetails: "Detalles clave",
    wriDetailsPh: "Nombres, fechas, puntos específicos...",
    wriGenerate: "✍️ Escribir",
    wriGenerating: "Escribiendo...",
    kitIngredients: "¿Qué ingredientes tienes?",
    kitIngredientsPh: "Huevos, espinaca, queso feta...",
    kitMeal: "Tipo de comida",
    kitMeals: [
      {id:"breakfast",label:"Desayuno"},
      {id:"lunch",label:"Almuerzo"},
      {id:"dinner",label:"Cena"},
      {id:"snack",label:"Snack"},
      {id:"dessert",label:"Postre"},
      {id:"drink",label:"Bebida / Cóctel"},
    ],
    kitDiet: "Dieta",
    kitDiets: [
      {id:"none",label:"Ninguna"},
      {id:"vegetarian",label:"Vegetariana"},
      {id:"vegan",label:"Vegana"},
      {id:"keto",label:"Keto"},
      {id:"glutenfree",label:"Sin gluten"},
    ],
    kitTime: "Tiempo disponible (min)",
    kitTimePh: "30",
    kitGenerate: "🍳 Crear receta",
    kitGenerating: "Cocinando ideas...",
    kitImage: "Generar foto del plato",
    fitType: "Actividad",
    fitTypes: [
      {id:"workout",label:"Rutina"},
      {id:"yoga",label:"Yoga"},
      {id:"meditation",label:"Meditación"},
      {id:"sleep",label:"Cuento para dormir"},
    ],
    fitLevel: "Nivel",
    fitLevels: [
      {id:"beginner",label:"Principiante"},
      {id:"intermediate",label:"Intermedio"},
      {id:"advanced",label:"Avanzado"},
    ],
    fitDuration: "Duración (min)",
    fitDurationPh: "20",
    fitFocus: "Enfoque / Meta",
    fitFocusPh: "Ej. Fuerza core, Aliviar estrés...",
    fitGenerate: "💪 Generar",
    fitGenerating: "Preparando rutina...",
    travDest: "Destino *",
    travDestPh: "Ej. Kyoto, Barcelona, Bali...",
    travDays: "Días",
    travDaysPh: "3",
    travBudget: "Presupuesto",
    travBudgets: [
      {id:"budget",label:"Económico"},
      {id:"moderate",label:"Moderado"},
      {id:"luxury",label:"Lujo"},
    ],
    travInterests: "Intereses",
    travInterestList: [
      {id:"food",label:"Gastronomía"},
      {id:"culture",label:"Cultura"},
      {id:"nature",label:"Naturaleza"},
      {id:"nightlife",label:"Vida nocturna"},
      {id:"relax",label:"Relajación"},
      {id:"adventure",label:"Aventura"},
    ],
    travGenerate: "✈️ Planificar",
    travGenerating: "Planificando...",
    travItinerary: "Itinerario",
    travPack: "Lista de equipaje",
    travTips: "Consejos locales",
    studyMode: "Modo",
    studyModes: [
      {id:"explain",label:"Explícame como si tuviera 5 años"},
      {id:"flashcards",label:"Flashcards"},
      {id:"quiz",label:"Preguntas"},
      {id:"summarize",label:"Resumir"},
      {id:"code",label:"Código / Debug"},
    ],
    studyTopic: "Tema o texto",
    studyTopicPh: "Pega texto o describe un concepto...",
    studySubject: "Materia (opcional)",
    studySubjectPh: "Física, Historia, JavaScript...",
    studyGenerate: "📚 Estudiar",
    studyGenerating: "Aprendiendo...",
    lifeType: "Herramienta",
    lifeTypes: [
      {id:"proscons",label:"Pros y contras"},
      {id:"decide",label:"Decisor"},
      {id:"compare",label:"Comparar"},
      {id:"tip",label:"Consejo diario"},
    ],
    lifeTopic: "Tema / Pregunta",
    lifeTopicPh: "Ej. ¿Comprar coche eléctrico?",
    lifeOptionA: "Opción A",
    lifeOptionB: "Opción B",
    lifeGenerate: "🧭 Analizar",
    lifeGenerating: "Pensando...",
    lifeRoll: "🎲 Lanzar dado",
    storyType: "Tipo",
    storyTypes: [
      {id:"bedtime",label:"Cuento"},
      {id:"poem",label:"Poema"},
      {id:"joke",label:"Chiste"},
      {id:"trivia",label:"Trivia"},
      {id:"motivation",label:"Motivación"},
    ],
    storyTheme: "Tema / Audiencia",
    storyThemePh: "Ej. Un zorro valiente, Aventura espacial...",
    storyLength: "Longitud",
    storyLengths: [
      {id:"short",label:"Corto"},
      {id:"medium",label:"Medio"},
      {id:"long",label:"Largo"},
    ],
    storyGenerate: "📖 Crear",
    storyGenerating: "Imaginando...",
    storyVoice: "Voz",
    storyVoices: [
      {id:"alloy",label:"Alloy"},
      {id:"echo",label:"Echo"},
      {id:"fable",label:"Fable"},
      {id:"onyx",label:"Onyx"},
      {id:"nova",label:"Nova"},
      {id:"shimmer",label:"Shimmer"},
    ],
    vidProduct: "¿De qué trata el vídeo?",
    vidProductPh: "Ej. Fiesta de cumpleaños, Nueva cafetería...",
    vidStyle: "Estilo",
    vidStyles: [
      {id:"cinematic",label:"Cinematográfico",desc:"Dramático"},
      {id:"social",label:"Social Media",desc:"Dinámico"},
      {id:"product",label:"Producto",desc:"Estudio limpio"},
      {id:"lifestyle",label:"Lifestyle",desc:"Emocional"},
    ],
    vidModel: "Modelo IA",
    vidModels: [
      {id:"wan-ai/wan2.2-t2v-a14b",label:"Wan 2.2",badge:"⚡ Rápido"},
      {id:"bytedance/seedance-1.0-lite",label:"Seedance Lite",badge:"🎬 Suave"},
      {id:"bytedance/seedance-1.0-pro",label:"Seedance Pro",badge:"✨ Calidad"},
    ],
    vidGenerate: "🎬 Generar vídeo",
    vidGenerating: "Generando vídeo...",
    vidReady: "✅ ¡Vídeo listo!",
    vidError: "⚠️ Error al generar vídeo.",
    vidDownload: "⬇ Descargar vídeo",
    vidNote: "⚠️ La generación tarda 1-3 min. Modelo User-Pays de Puter.js.",
  },

  /* ─── GERMAN ────────────────────────────────────────────────── */
  de: {
    appName: "EverydayAI",
    appTagline: "Dein kostenloser AI-Begleiter für Arbeit & Alltag",
    history: "📂 Verlauf",
    historyEmpty: "Noch keine Einträge.",
    historyClear: "🗑 Verlauf löschen",
    createFirst: "+ Ersten Eintrag erstellen",
    loading: "⟳ Generiere...",
    loadingSub: "Die AI arbeitet daran",
    error: "Etwas ist schief gelaufen. Bitte erneut versuchen!",
    retry: "↺ Wiederholen",
    copy: "📋 Kopieren",
    download: "⬇ Herunterladen",
    share: "Teilen",
    new: "Neu",
    surprise: "🎲 Überrasch mich",
    readAloud: "🔊 Vorlesen",
    stopAudio: "⏹ Stopp",
    tools: {
      marketing: { title: "Marketing", desc: "Anzeigen & Posts" },
      visuals:   { title: "Bilder", desc: "Kunst, Hintergründe" },
      writer:    { title: "Schreiben", desc: "E-Mails, Briefe" },
      kitchen:   { title: "Küche", desc: "Rezepte & Pläne" },
      fitness:   { title: "Fitness", desc: "Workouts & Wellness" },
      travel:    { title: "Reisen", desc: "Routen & Tipps" },
      study:     { title: "Lernen", desc: "Verstehen & Quiz" },
      life:      { title: "Alltag", desc: "Entscheidungen" },
      stories:   { title: "Geschichten", desc: "Märchen, Stimme" },
      video:     { title: "Video", desc: "AI-Clips" },
    },
    mktProduct: "Produkt / Dienstleistung *",
    mktProductPh: "Z.B. Ledertasche, Yoga-Kurs...",
    mktDesc: "Beschreibung (empfohlen)",
    mktDescPh: "Zielgruppe, Vorteile, Stimmung...",
    mktSlogan: "Slogan (optional)",
    mktStyle: "Stil",
    mktFormat: "Format",
    mktGenerate: "✦ Marketing-Set",
    mktGenerating: "Kampagne wird erstellt...",
    mktHeadline: "Überschrift",
    mktSub: "Untertitel",
    mktBody: "Text",
    mktCta: "Handlungsaufforderung",
    mktHashtags: "Hashtags",
    mktPalette: "Farbpalette",
    mktVariations: "Bildvariationen",
    mktPng: "⬇ PNG herunterladen",
    mktCopyPrompt: "📋 Prompt kopieren",
    mktRegen: "↺ Neu generieren",
    mktNew: "+ Neue Kampagne",
    styleNames: { modern:"Modern", bold:"Mutig", elegant:"Elegant", playful:"Verspielt", corporate:"Geschäftlich" },
    styleDescs: { modern:"Sauber", bold:"Stark", elegant:"Luxus", playful:"Fröhlich", corporate:"Professionell" },
    formats: [
      {id:"instagram",label:"Instagram",size:"1080×1080",icon:"📸"},
      {id:"facebook",label:"Facebook",size:"1200×628",icon:"📘"},
      {id:"story",label:"Story",size:"1080×1920",icon:"📱"},
      {id:"flyer",label:"Flyer",size:"A4",icon:"📄"},
    ],
    mktPrompt: (product, desc, slogan, style, format) =>
      `Du bist Senior Creative. Erstelle JSON für:
Produkt: ${product}
${desc?`Beschreibung: ${desc}`:""}
${slogan?`Slogan: ${slogan}`:""}
Format: ${format}
Stil: ${style}
Nur JSON:
{"headline":"max 8 Wörter","subheadline":"max 15","body":"2-3 Sätze","cta":"max 4 Wörter","hashtags":["t1","t2","t3","t4","t5"],"colorScheme":{"primary":"#hex","secondary":"#hex","accent":"#hex","text":"#hex","background":"#hex"},"imagePrompt":"DALL-E 3 Prompt auf Englisch: professionelles Marketingfoto, kein Text"}`,
    visPrompt: "Beschreibe dein Bild",
    visPromptPh: "Eine Cyberpunk-Katze auf einem Motorrad im Regen...",
    visStyle: "Kunststil",
    visStyles: [
      {id:"photo",label:"Fotorealistisch"},
      {id:"anime",label:"Anime"},
      {id:"oil",label:"Ölgemälde"},
      {id:"3d",label:"3D-Render"},
      {id:"pixel",label:"Pixel Art"},
      {id:"watercolor",label:"Aquarell"},
    ],
    visRatio: "Seitenverhältnis",
    visRatios: [
      {id:"1:1",label:"Quadrat",w:1024,h:1024},
      {id:"16:9",label:"Quer",w:1024,h:576},
      {id:"9:16",label:"Hoch",w:576,h:1024},
      {id:"21:9",label:"Ultrawide",w:1024,h:440},
    ],
    visGenerate: "🎨 Generieren",
    visGenerating: "Male...",
    visModel: "Modell",
    visModels: [
      {id:"dall-e-3",label:"DALL-E 3"},
      {id:"flux-schnell",label:"Flux Schnell"},
      {id:"gpt-image-1",label:"GPT Image"},
    ],
    wriType: "Was schreibst du?",
    wriTypes: [
      {id:"email",label:"E-Mail / Brief"},
      {id:"social",label:"Social Media"},
      {id:"bio",label:"Biografie"},
      {id:"message",label:"Nachricht"},
      {id:"formal",label:"Formeller Brief"},
    ],
    wriTone: "Tonfall",
    wriTones: [
      {id:"professional",label:"Professionell"},
      {id:"casual",label:"Casual"},
      {id:"funny",label:"Witzig"},
      {id:"romantic",label:"Romantisch"},
      {id:"apologetic",label:"Entschuldigend"},
      {id:"persuasive",label:"Überzeugend"},
    ],
    wriTopic: "Thema / Kontext",
    wriTopicPh: "Z.B. Urlaubsanfrage, Entschuldigung für Verspätung...",
    wriDetails: "Wichtige Details",
    wriDetailsPh: "Namen, Daten, Punkte...",
    wriGenerate: "✍️ Schreiben",
    wriGenerating: "Schreibe...",
    kitIngredients: "Welche Zutaten hast du?",
    kitIngredientsPh: "Eier, Spinat, Feta, Tomate...",
    kitMeal: "Mahlzeit",
    kitMeals: [
      {id:"breakfast",label:"Frühstück"},
      {id:"lunch",label:"Mittagessen"},
      {id:"dinner",label:"Abendessen"},
      {id:"snack",label:"Snack"},
      {id:"dessert",label:"Dessert"},
      {id:"drink",label:"Getränk / Cocktail"},
    ],
    kitDiet: "Ernährung",
    kitDiets: [
      {id:"none",label:"Keine"},
      {id:"vegetarian",label:"Vegetarisch"},
      {id:"vegan",label:"Vegan"},
      {id:"keto",label:"Keto"},
      {id:"glutenfree",label:"Glutenfrei"},
    ],
    kitTime: "Zeit (Minuten)",
    kitTimePh: "30",
    kitGenerate: "🍳 Rezept erstellen",
    kitGenerating: "Rezepte werden erstellt...",
    kitImage: "Gerichtsfoto generieren",
    fitType: "Aktivität",
    fitTypes: [
      {id:"workout",label:"Workout"},
      {id:"yoga",label:"Yoga / Dehnen"},
      {id:"meditation",label:"Meditation"},
      {id:"sleep",label:"Gute-Nacht-Geschichte"},
    ],
    fitLevel: "Level",
    fitLevels: [
      {id:"beginner",label:"Anfänger"},
      {id:"intermediate",label:"Mittel"},
      {id:"advanced",label:"Fortgeschritten"},
    ],
    fitDuration: "Dauer (Min)",
    fitDurationPh: "20",
    fitFocus: "Fokus / Ziel",
    fitFocusPh: "Z.B. Core, Stressabbau, besserer Schlaf...",
    fitGenerate: "💪 Generieren",
    fitGenerating: "Routinen wird erstellt...",
    travDest: "Reiseziel *",
    travDestPh: "Z.B. Kyoto, Barcelona, Bali...",
    travDays: "Tage",
    travDaysPh: "3",
    travBudget: "Budget",
    travBudgets: [
      {id:"budget",label:"Budget"},
      {id:"moderate",label:"Mittel"},
      {id:"luxury",label:"Luxus"},
    ],
    travInterests: "Interessen",
    travInterestList: [
      {id:"food",label:"Essen"},
      {id:"culture",label:"Kultur"},
      {id:"nature",label:"Natur"},
      {id:"nightlife",label:"Nachtleben"},
      {id:"relax",label:"Entspannung"},
      {id:"adventure",label:"Abenteuer"},
    ],
    travGenerate: "✈️ Reise planen",
    travGenerating: "Reise wird geplant...",
    travItinerary: "Reiseroute",
    travPack: "Packliste",
    travTips: "Lokale Tipps",
    studyMode: "Modus",
    studyModes: [
      {id:"explain",label:"Einfach erklärt"},
      {id:"flashcards",label:"Karteikarten"},
      {id:"quiz",label:"Quiz"},
      {id:"summarize",label:"Zusammenfassen"},
      {id:"code",label:"Code / Debug"},
    ],
    studyTopic: "Thema oder Text",
    studyTopicPh: "Text einfügen oder Konzept beschreiben...",
    studySubject: "Fach (optional)",
    studySubjectPh: "Physik, Geschichte, JavaScript...",
    studyGenerate: "📚 Lernen",
    studyGenerating: "Lerne...",
    lifeType: "Werkzeug",
    lifeTypes: [
      {id:"proscons",label:"Pro & Contra"},
      {id:"decide",label:"Entscheidungshilfe"},
      {id:"compare",label:"Vergleichen"},
      {id:"tip",label:"Alltagstipp"},
    ],
    lifeTopic: "Thema / Frage",
    lifeTopicPh: "Z.B. Elektroauto kaufen?",
    lifeOptionA: "Option A",
    lifeOptionB: "Option B",
    lifeGenerate: "🧭 Analysieren",
    lifeGenerating: "Denke...",
    lifeRoll: "🎲 Würfeln",
    storyType: "Typ",
    storyTypes: [
      {id:"bedtime",label:"Gute-Nacht-Geschichte"},
      {id:"poem",label:"Gedicht"},
      {id:"joke",label:"Witz"},
      {id:"trivia",label:"Quizfrage"},
      {id:"motivation",label:"Motivation"},
    ],
    storyTheme: "Thema / Zielgruppe",
    storyThemePh: "Z.B. Ein mutiger Fuchs, Weltraumabenteuer...",
    storyLength: "Länge",
    storyLengths: [
      {id:"short",label:"Kurz"},
      {id:"medium",label:"Mittel"},
      {id:"long",label:"Lang"},
    ],
    storyGenerate: "📖 Erstellen",
    storyGenerating: "Stelle mir vor...",
    storyVoice: "Stimme",
    storyVoices: [
      {id:"alloy",label:"Alloy"},
      {id:"echo",label:"Echo"},
      {id:"fable",label:"Fable"},
      {id:"onyx",label:"Onyx"},
      {id:"nova",label:"Nova"},
      {id:"shimmer",label:"Shimmer"},
    ],
    vidProduct: "Worum geht es im Video?",
    vidProductPh: "Z.B. Geburtstagsparty, Neues Café...",
    vidStyle: "Videostil",
    vidStyles: [
      {id:"cinematic",label:"Cinematisch",desc:"Dramatisch"},
      {id:"social",label:"Social Media",desc:"Dynamisch"},
      {id:"product",label:"Produkt",desc:"Studio"},
      {id:"lifestyle",label:"Lifestyle",desc:"Emotional"},
    ],
    vidModel: "KI-Modell",
    vidModels: [
      {id:"wan-ai/wan2.2-t2v-a14b",label:"Wan 2.2",badge:"⚡ Schnell"},
      {id:"bytedance/seedance-1.0-lite",label:"Seedance Lite",badge:"🎬 Flüssig"},
      {id:"bytedance/seedance-1.0-pro",label:"Seedance Pro",badge:"✨ Qualität"},
    ],
    vidGenerate: "🎬 Video generieren",
    vidGenerating: "Video wird generiert...",
    vidReady: "✅ Video fertig!",
    vidError: "⚠️ Video fehlgeschlagen.",
    vidDownload: "⬇ Video herunterladen",
    vidNote: "⚠️ Videogenerierung dauert 1-3 Min. Puter.js User-Pays.",
  },

  /* ─── ITALIAN ───────────────────────────────────────────────── */
  it: {
    appName: "EverydayAI",
    appTagline: "Il tuo compagno AI gratuito per lavoro e vita quotidiana",
    history: "📂 Cronologia",
    historyEmpty: "Nessun elemento salvato.",
    historyClear: "🗑 Cancella cronologia",
    createFirst: "+ Crea primo elemento",
    loading: "⟳ Generazione...",
    loadingSub: "L'AI sta lavorando",
    error: "Qualcosa è andato storto. Riprova!",
    retry: "↺ Riprova",
    copy: "📋 Copia",
    download: "⬇ Scarica",
    share: "Condividi",
    new: "Nuovo",
    surprise: "🎲 Sorprendimi",
    readAloud: "🔊 Leggi ad alta voce",
    stopAudio: "⏹ Ferma",
    tools: {
      marketing: { title: "Marketing", desc: "Annunci e post" },
      visuals:   { title: "Visivi", desc: "Arte, sfondi, avatar" },
      writer:    { title: "Scrittura", desc: "Email, lettere" },
      kitchen:   { title: "Cucina", desc: "Ricette e menu" },
      fitness:   { title: "Fitness", desc: "Allenamenti" },
      travel:    { title: "Viaggi", desc: "Itinerari" },
      study:     { title: "Studio", desc: "Impara e capisci" },
      life:      { title: "Vita", desc: "Decisioni" },
      stories:   { title: "Storie", desc: "Racconti, voce" },
      video:     { title: "Video", desc: "Clip AI" },
    },
    mktProduct: "Prodotto / Servizio *",
    mktProductPh: "Es. Borsa artigianale, Corso yoga...",
    mktDesc: "Descrizione (consigliato)",
    mktDescPh: "Pubblico, benefici, atmosfera...",
    mktSlogan: "Slogan (opzionale)",
    mktStyle: "Stile",
    mktFormat: "Formato",
    mktGenerate: "✦ Genera kit",
    mktGenerating: "Generando campagna...",
    mktHeadline: "Titolo",
    mktSub: "Sottotitolo",
    mktBody: "Testo",
    mktCta: "Azione",
    mktHashtags: "Hashtag",
    mktPalette: "Palette",
    mktVariations: "Variazioni",
    mktPng: "⬇ Scarica PNG",
    mktCopyPrompt: "📋 Copia prompt",
    mktRegen: "↺ Rigenera",
    mktNew: "+ Nuova campagna",
    styleNames: { modern:"Moderno", bold:"Audace", elegant:"Elegante", playful:"Giocoso", corporate:"Aziendale" },
    styleDescs: { modern:"Pulito", bold:"Forte", elegant:"Lusso", playful:"Allegro", corporate:"Professionale" },
    formats: [
      {id:"instagram",label:"Instagram",size:"1080×1080",icon:"📸"},
      {id:"facebook",label:"Facebook",size:"1200×628",icon:"📘"},
      {id:"story",label:"Story",size:"1080×1920",icon:"📱"},
      {id:"flyer",label:"Volantino",size:"A4",icon:"📄"},
    ],
    mktPrompt: (product, desc, slogan, style, format) =>
      `Sei un creativo senior. Crea JSON per:
Prodotto: ${product}
${desc?`Descrizione: ${desc}`:""}
${slogan?`Slogan: ${slogan}`:""}
Formato: ${format}
Stile: ${style}
Solo JSON:
{"headline":"max 8 parole","subheadline":"max 15","body":"2-3 frasi","cta":"max 4 parole","hashtags":["t1","t2","t3","t4","t5"],"colorScheme":{"primary":"#hex","secondary":"#hex","accent":"#hex","text":"#hex","background":"#hex"},"imagePrompt":"Prompt DALL-E 3 in inglese: foto marketing professionale, senza testo"}`,
    visPrompt: "Descrivi l'immagine",
    visPromptPh: "Un gatto cyberpunk in moto sotto la pioggia a Tokio...",
    visStyle: "Stile artistico",
    visStyles: [
      {id:"photo",label:"Fotorealistico"},
      {id:"anime",label:"Anime"},
      {id:"oil",label:"Olio"},
      {id:"3d",label:"3D"},
      {id:"pixel",label:"Pixel Art"},
      {id:"watercolor",label:"Acquerello"},
    ],
    visRatio: "Rapporto",
    visRatios: [
      {id:"1:1",label:"Quadrato",w:1024,h:1024},
      {id:"16:9",label:"Orizzontale",w:1024,h:576},
      {id:"9:16",label:"Verticale",w:576,h:1024},
      {id:"21:9",label:"Ultrawide",w:1024,h:440},
    ],
    visGenerate: "🎨 Genera",
    visGenerating: "Dipingendo...",
    visModel: "Modello",
    visModels: [
      {id:"dall-e-3",label:"DALL-E 3"},
      {id:"flux-schnell",label:"Flux Schnell"},
      {id:"gpt-image-1",label:"GPT Image"},
    ],
    wriType: "Cosa stai scrivendo?",
    wriTypes: [
      {id:"email",label:"Email / Lettera"},
      {id:"social",label:"Social media"},
      {id:"bio",label:"Bio"},
      {id:"message",label:"Messaggio"},
      {id:"formal",label:"Lettera formale"},
    ],
    wriTone: "Tono",
    wriTones: [
      {id:"professional",label:"Professionale"},
      {id:"casual",label:"Casual"},
      {id:"funny",label:"Divertente"},
      {id:"romantic",label:"Romantico"},
      {id:"apologetic",label:"Scusante"},
      {id:"persuasive",label:"Persuasivo"},
    ],
    wriTopic: "Argomento / Contesto",
    wriTopicPh: "Es. Richiesta ferie, Scuse per ritardo...",
    wriDetails: "Dettagli chiave",
    wriDetailsPh: "Nomi, date, punti specifici...",
    wriGenerate: "✍️ Scrivi",
    wriGenerating: "Scrivendo...",
    kitIngredients: "Quali ingredienti hai?",
    kitIngredientsPh: "Uova, spinaci, feta, pomodoro...",
    kitMeal: "Pasto",
    kitMeals: [
      {id:"breakfast",label:"Colazione"},
      {id:"lunch",label:"Pranzo"},
      {id:"dinner",label:"Cena"},
      {id:"snack",label:"Snack"},
      {id:"dessert",label:"Dolce"},
      {id:"drink",label:"Drink / Cocktail"},
    ],
    kitDiet: "Dieta",
    kitDiets: [
      {id:"none",label:"Nessuna"},
      {id:"vegetarian",label:"Vegetariana"},
      {id:"vegan",label:"Vegana"},
      {id:"keto",label:"Keto"},
      {id:"glutenfree",label:"Senza glutine"},
    ],
    kitTime: "Tempo disponibile (min)",
    kitTimePh: "30",
    kitGenerate: "🍳 Crea ricetta",
    kitGenerating: "Creando ricette...",
    kitImage: "Genera foto del piatto",
    fitType: "Attività",
    fitTypes: [
      {id:"workout",label:"Allenamento"},
      {id:"yoga",label:"Yoga / Stretching"},
      {id:"meditation",label:"Meditazione"},
      {id:"sleep",label:"Storia della buonanotte"},
    ],
    fitLevel: "Livello",
    fitLevels: [
      {id:"beginner",label:"Principiante"},
      {id:"intermediate",label:"Intermedio"},
      {id:"advanced",label:"Avanzato"},
    ],
    fitDuration: "Durata (min)",
    fitDurationPh: "20",
    fitFocus: "Focus / Obiettivo",
    fitFocusPh: "Es. Core, Anti-stress, Sonno...",
    fitGenerate: "💪 Genera",
    fitGenerating: "Preparando routine...",
    travDest: "Destinazione *",
    travDestPh: "Es. Kyoto, Barcellona, Bali...",
    travDays: "Giorni",
    travDaysPh: "3",
    travBudget: "Budget",
    travBudgets: [
      {id:"budget",label:"Economico"},
      {id:"moderate",label:"Moderato"},
      {id:"luxury",label:"Lusso"},
    ],
    travInterests: "Interessi",
    travInterestList: [
      {id:"food",label:"Cucina"},
      {id:"culture",label:"Cultura"},
      {id:"nature",label:"Natura"},
      {id:"nightlife",label:"Vita notturna"},
      {id:"relax",label:"Relax"},
      {id:"adventure",label:"Avventura"},
    ],
    travGenerate: "✈️ Pianifica",
    travGenerating: "Pianificando...",
    travItinerary: "Itinerario",
    travPack: "Lista bagagli",
    travTips: "Consigli locali",
    studyMode: "Modalità",
    studyModes: [
      {id:"explain",label:"Spiegami come se avessi 5 anni"},
      {id:"flashcards",label:"Flashcard"},
      {id:"quiz",label:"Quiz"},
      {id:"summarize",label:"Riassumi"},
      {id:"code",label:"Codice / Debug"},
    ],
    studyTopic: "Argomento o testo",
    studyTopicPh: "Incolla testo o descrivi un concetto...",
    studySubject: "Materia (opzionale)",
    studySubjectPh: "Fisica, Storia, JavaScript...",
    studyGenerate: "📚 Studia",
    studyGenerating: "Studio...",
    lifeType: "Strumento",
    lifeTypes: [
      {id:"proscons",label:"Pro e contro"},
      {id:"decide",label:"Decidi"},
      {id:"compare",label:"Confronta"},
      {id:"tip",label:"Consiglio giornaliero"},
    ],
    lifeTopic: "Argomento / Domanda",
    lifeTopicPh: "Es. Comprare auto elettrica?",
    lifeOptionA: "Opzione A",
    lifeOptionB: "Opzione B",
    lifeGenerate: "🧭 Analizza",
    lifeGenerating: "Penso...",
    lifeRoll: "🎲 Tira dado",
    storyType: "Tipo",
    storyTypes: [
      {id:"bedtime",label:"Fiaba"},
      {id:"poem",label:"Poesia"},
      {id:"joke",label:"Barzelletta"},
      {id:"trivia",label:"Curiosità"},
      {id:"motivation",label:"Motivazione"},
    ],
    storyTheme: "Tema / Pubblico",
    storyThemePh: "Es. Una volpe coraggiosa, Avventura spaziale...",
    storyLength: "Lunghezza",
    storyLengths: [
      {id:"short",label:"Breve"},
      {id:"medium",label:"Media"},
      {id:"long",label:"Lunga"},
    ],
    storyGenerate: "📖 Crea",
    storyGenerating: "Immaginando...",
    storyVoice: "Voce",
    storyVoices: [
      {id:"alloy",label:"Alloy"},
      {id:"echo",label:"Echo"},
      {id:"fable",label:"Fable"},
      {id:"onyx",label:"Onyx"},
      {id:"nova",label:"Nova"},
      {id:"shimmer",label:"Shimmer"},
    ],
    vidProduct: "Di cosa tratta il video?",
    vidProductPh: "Es. Festa di compleanno, Nuovo caffè...",
    vidStyle: "Stile video",
    vidStyles: [
      {id:"cinematic",label:"Cinematografico",desc:"Drammatico"},
      {id:"social",label:"Social",desc:"Dinamico"},
      {id:"product",label:"Prodotto",desc:"Studio"},
      {id:"lifestyle",label:"Lifestyle",desc:"Emozionale"},
    ],
    vidModel: "Modello IA",
    vidModels: [
      {id:"wan-ai/wan2.2-t2v-a14b",label:"Wan 2.2",badge:"⚡ Veloce"},
      {id:"bytedance/seedance-1.0-lite",label:"Seedance Lite",badge:"🎬 Fluido"},
      {id:"bytedance/seedance-1.0-pro",label:"Seedance Pro",badge:"✨ Qualità"},
    ],
    vidGenerate: "🎬 Genera video",
    vidGenerating: "Generando video...",
    vidReady: "✅ Video pronto!",
    vidError: "⚠️ Errore video.",
    vidDownload: "⬇ Scarica video",
    vidNote: "⚠️ La generazione richiede 1-3 min. Modello User-Pays di Puter.js.",
  },
};


/* ─── FREEMIUM & MONETIZATION SYSTEM ───────────────────────── */
const DAILY_LIMIT_FREE = 3;
const PRO_PRICE_MONTHLY = "$4.99";
const PRO_PRICE_YEARLY = "$39.99";

const checkProStatus = () => localStorage.getItem("everydayai_pro") === "true";

const getUsageKey = (toolId) => `everydayai_usage_${toolId}_${new Date().toDateString()}`;

const getUsageCount = (toolId) => parseInt(localStorage.getItem(getUsageKey(toolId)) || "0", 10);

const incrementUsage = (toolId) => {
  const key = getUsageKey(toolId);
  localStorage.setItem(key, String(getUsageCount(toolId) + 1));
};

const getRemainingUses = (toolId) => {
  if (checkProStatus()) return Infinity;
  return Math.max(0, DAILY_LIMIT_FREE - getUsageCount(toolId));
};

const canGenerate = (toolId) => checkProStatus() || getRemainingUses(toolId) > 0;

function ProBadge() {
  return (
    <span style={{background:"linear-gradient(135deg,#f0c040,#e07020)",color:"#0f0f1a",fontSize:"10px",fontWeight:"bold",padding:"2px 8px",borderRadius:"10px",marginLeft:"8px",letterSpacing:"0.05em",textTransform:"uppercase"}}>
      PRO
    </span>
  );
}

function UsageCounter({toolId}) {
  const [rem, setRem] = useState(getRemainingUses(toolId));
  useEffect(() => {const i=setInterval(()=>setRem(getRemainingUses(toolId)),1000);return()=>clearInterval(i);},[toolId]);
  if (checkProStatus()) return <div style={{fontSize:"11px",color:"#f0c040",marginBottom:"8px"}}>✦ Unlimited — Pro Active</div>;
  return <div style={{fontSize:"11px",color:rem===0?"#ff8080":"rgba(232,224,213,0.5)",marginBottom:"8px"}}>{rem>0?`🎫 ${rem} free generation${rem!==1?'s':''} left today`:`⛔ Daily limit reached`}</div>;
}

function UpgradeBanner({onUpgrade}) {
  if (checkProStatus()) return null;
  return (
    <div style={{background:"linear-gradient(135deg,rgba(240,192,64,0.15),rgba(224,112,32,0.1))",border:"1px solid rgba(240,192,64,0.3)",borderRadius:"12px",padding:"14px 16px",marginBottom:"18px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"12px",flexWrap:"wrap"}}>
      <div>
        <div style={{fontSize:"13px",fontWeight:"bold",color:"#f0c040",marginBottom:"3px"}}>✦ Upgrade to Pro</div>
        <div style={{fontSize:"11px",color:"rgba(232,224,213,0.6)",lineHeight:1.5}}>Unlimited AI, no ads, higher quality, faster speed.</div>
      </div>
      <button onClick={onUpgrade} style={{...S.goldBtn,padding:"10px 18px",fontSize:"13px",whiteSpace:"nowrap"}}>{PRO_PRICE_MONTHLY}/mo</button>
    </div>
  );
}

function AdBanner() {
  if (checkProStatus()) return null;
  return (
    <div style={{width:"100%",height:"50px",background:"rgba(255,255,255,0.03)",border:"1px dashed rgba(240,192,64,0.2)",borderRadius:"8px",display:"flex",alignItems:"center",justifyContent:"center",marginTop:"16px",fontSize:"11px",color:"rgba(232,224,213,0.3)",letterSpacing:"0.1em",textTransform:"uppercase"}}>
      Ad Space — Upgrade to Remove
    </div>
  );
}

function PaywallModal({t, toolName, onClose, onUpgrade}) {
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.85)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,padding:"20px"}} onClick={onClose}>
      <div style={{background:"linear-gradient(135deg,#1a1a2e,#16213e)",border:"1px solid rgba(240,192,64,0.3)",borderRadius:"16px",padding:"28px 24px",maxWidth:"360px",width:"100%",textAlign:"center"}} onClick={e=>e.stopPropagation()}>
        <div style={{fontSize:"40px",marginBottom:"12px"}}>✨</div>
        <h2 style={{color:"#f0c040",margin:"0 0 8px",fontSize:"20px",fontWeight:"normal"}}>Daily Limit Reached</h2>
        <p style={{color:"rgba(232,224,213,0.6)",fontSize:"13px",lineHeight:1.6,margin:"0 0 20px"}}>
          You have used all {DAILY_LIMIT_FREE} free generations for {toolName} today.
        </p>
        <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>
          <button onClick={onUpgrade} style={{...S.goldBtn,padding:"14px",fontSize:"15px"}}>Upgrade Pro — {PRO_PRICE_MONTHLY}/mo</button>
          <button onClick={onClose} style={{...S.ghostBtn,padding:"12px",fontSize:"13px"}}>Maybe Later</button>
        </div>
        <p style={{fontSize:"10px",color:"rgba(232,224,213,0.3)",marginTop:"14px"}}>Or watch a rewarded ad for +3 generations</p>
      </div>
    </div>
  );
}

/* ─── STYLES ─────────────────────────────────────────────────── */
const S = {
  input: { width:"100%", padding:"13px 16px", fontSize:"14px", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(240,192,64,0.3)", borderRadius:"10px", color:"#e8e0d5", outline:"none", boxSizing:"border-box", fontFamily:"inherit" },
  goldLabel: { display:"block", fontSize:"11px", letterSpacing:"0.15em", color:"#f0c040", marginBottom:"8px", textTransform:"uppercase" },
  goldBtn: { background:"linear-gradient(135deg,#f0c040,#e07020)", color:"#0f0f1a", border:"none", borderRadius:"10px", cursor:"pointer", fontFamily:"inherit", fontWeight:"bold" },
  ghostBtn: { background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.12)", color:"#e8e0d5", borderRadius:"10px", cursor:"pointer", fontFamily:"inherit" },
  card: { background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:"14px", padding:"18px" },
};

/* ─── SHARED COMPONENTS ──────────────────────────────────────── */
function Spinner({size=44, label="", sub=""}) {
  return (
    <div style={{textAlign:"center", padding:"32px 20px"}}>
      <div style={{width:size, height:size, margin:"0 auto 14px", border:"3px solid rgba(240,192,64,0.15)", borderTopColor:"#f0c040", borderRadius:"50%", animation:"spin 1s linear infinite"}} />
      {label && <p style={{color:"#f0c040", margin:"0 0 4px", fontSize:"14px"}}>{label}</p>}
      {sub && <p style={{color:"rgba(232,224,213,0.35)", margin:0, fontSize:"12px"}}>{sub}</p>}
    </div>
  );
}

function ImgCard({src, loading, error, onRetry, onSelect, selected, retryLabel}) {
  return (
    <div onClick={()=>src && onSelect?.()} style={{borderRadius:"10px", overflow:"hidden", position:"relative", border:selected?"2px solid #f0c040":"2px solid transparent", cursor:src?"pointer":"default", aspectRatio:"1/1", background:"rgba(255,255,255,0.04)", display:"flex", alignItems:"center", justifyContent:"center", transition:"border-color 0.2s"}}>
      {loading && <Spinner size={32} />}
      {src && !loading && (
        <>
          <img src={src} alt="" style={{width:"100%", height:"100%", objectFit:"cover", display:"block"}} />
          {selected && <div style={{position:"absolute", top:6, right:6, background:"#f0c040", color:"#0f0f1a", borderRadius:"50%", width:22, height:22, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:"bold"}}>✓</div>}
        </>
      )}
      {error && !loading && <button onClick={e=>{e.stopPropagation(); onRetry?.();}} style={{...S.ghostBtn, padding:"6px 12px", fontSize:"12px"}}>{retryLabel}</button>}
    </div>
  );
}

function CopyBtn({text, label}) {
  const [ok, setOk] = useState(false);
  return (
    <button onClick={()=>{
      navigator.clipboard.writeText(text)
        .then(()=>{setOk(true); setTimeout(()=>setOk(false),1500);})
        .catch(()=>{setOk(false); alert("Copy failed. Please copy manually.");});
    }} style={{...S.ghostBtn, padding:"8px 14px", fontSize:"12px"}}>
      {ok ? "✓ Copied" : label}
    </button>
  );
}

/* ─── TOOL: MARKETING ────────────────────────────────────────── */
function MarketingTool({t, lang, onSave}) {
  const [product, setProduct] = useState("");
  const [desc, setDesc] = useState("");
  const [slogan, setSlogan] = useState("");
  const [style, setStyle] = useState("modern");
  const [format, setFormat] = useState("instagram");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [images, setImages] = useState([]);
  const [selImg, setSelImg] = useState(0);
  const [error, setError] = useState(null);

  const selFmt = t.formats.find(f=>f.id===format);

  const genImage = async (prompt, idx) => {
    setImages(prev=>{const n=[...prev]; n[idx]={src:null,loading:true,error:false}; return n;});
    try {
      const src = await aiImage(prompt + ", professional marketing photo, commercial photography, no text, no watermark", {model:"dall-e-3"});
      setImages(prev=>{const n=[...prev]; n[idx]={src,loading:false,error:false}; return n;});
      return src;
    } catch {
      setImages(prev=>{const n=[...prev]; n[idx]={src:null,loading:false,error:true}; return n;});
      return null;
    }
  };

  const generate = async () => {
    if (!product.trim()) return;
    setLoading(true); setError(null); setResult(null); setImages([]);
    try {
      const prompt = t.mktPrompt(product, desc, slogan, style, selFmt?.label);
      const text = await aiText(prompt, {model:"gpt-4o-mini"});
      const cleaned = text.replace(/```json|```/g,"").trim();
      const parsed = JSON.parse(cleaned);
      setResult(parsed);
      setImages(Array(3).fill({src:null,loading:true,error:false}));
      setSelImg(0);
      const imgs = await Promise.all(Array.from({length:3},(_,i)=>genImage(parsed.imagePrompt,i)));
      onSave?.({tool:"marketing", title:product, result:parsed, images:imgs.filter(Boolean), lang});
    } catch(e) { console.error(e); setError(t.error); }
    finally { setLoading(false); }
  };

  const exportPNG = async () => {
    const imgSrc = images[selImg]?.src;
    const canvas = document.createElement("canvas");
    canvas.width = 1080; canvas.height = 1400;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = result.colorScheme.background || "#1a1a2e";
    ctx.fillRect(0,0,1080,1400);
    if (imgSrc) {
      const img = new Image(); img.crossOrigin = "anonymous";
      await new Promise(res=>{img.onload=res; img.onerror=res; img.src=imgSrc;});
      ctx.drawImage(img,0,0,1080,700);
    }
    const grad = ctx.createLinearGradient(0,500,0,700);
    grad.addColorStop(0,"rgba(0,0,0,0)"); grad.addColorStop(1,result.colorScheme.background||"#1a1a2e");
    ctx.fillStyle = grad; ctx.fillRect(0,500,1080,200);
    ctx.fillStyle = result.colorScheme.primary || "#f0c040"; ctx.fillRect(0,700,1080,6);
    const ty = 740;
    ctx.fillStyle = result.colorScheme.primary || "#f0c040"; ctx.font="bold 56px sans-serif";
    ctx.fillText(result.headline||"",60,ty);
    ctx.fillStyle = result.colorScheme.text || "#fff"; ctx.font="36px sans-serif";
    ctx.fillText(result.subheadline||"",60,ty+70);
    ctx.font="28px sans-serif"; ctx.fillStyle="rgba(255,255,255,0.7)";
    const words = (result.body||"").split(" "); let line="", lineY=ty+140;
    for (const w of words) {
      const test = line + w + " ";
      if (ctx.measureText(test).width > 960 && line) { ctx.fillText(line,60,lineY); line = w+" "; lineY += 40; }
      else line = test;
    }
    ctx.fillText(line,60,lineY);
    ctx.fillStyle = result.colorScheme.accent || "#e07020"; ctx.beginPath(); ctx.roundRect(60,lineY+50,320,70,12); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font="bold 30px sans-serif"; ctx.fillText(result.cta||"",90,lineY+93);
    ctx.fillStyle = (result.colorScheme.primary||"#f0c040")+"88"; ctx.font="24px sans-serif";
    ctx.fillText((result.hashtags||[]).map(t=>"#"+t).join("  "),60,1360);
    const link = document.createElement("a");
    link.download = `marketing-${product.slice(0,20).replace(/\s/g,"-")}.png`;
    link.href = canvas.toDataURL("image/png"); link.click();
  };

  if (result && !loading) {
    return (
      <div>
        <div style={{textAlign:"center", marginBottom:22}}>
          <div style={{fontSize:"11px", letterSpacing:"0.2em", color:"#f0c040", marginBottom:10, textTransform:"uppercase"}}>✦ {t.mktHeadline}</div>
          <h1 style={{fontSize:"clamp(20px,4vw,32px)", fontWeight:"normal", margin:"0 0 4px"}}>{result.headline}</h1>
          <p style={{color:"rgba(232,224,213,0.4)", fontSize:"12px"}}>{selFmt?.label} · {selFmt?.size}</p>
        </div>
        {images.length>0 && (
          <div style={{marginBottom:16}}>
            <label style={S.goldLabel}>{t.mktVariations}</label>
            <div className="grid-3" style={{display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8}}>
              {images.map((img,i)=><ImgCard key={i} src={img.src} loading={img.loading} error={img.error} onRetry={()=>genImage(result.imagePrompt,i)} onSelect={()=>setSelImg(i)} selected={selImg===i} retryLabel={t.retry} />)}
            </div>
            {images[selImg]?.src && <img src={images[selImg].src} alt="" style={{width:"100%", borderRadius:12, marginTop:9, display:"block"}} />}
          </div>
        )}
        <div style={{borderRadius:14, overflow:"hidden", marginBottom:14, background:result.colorScheme.background, border:"1px solid rgba(255,255,255,0.07)", boxShadow:"0 14px 40px rgba(0,0,0,0.4)"}}>
          <div style={{height:4, background:`linear-gradient(90deg,${result.colorScheme.primary},${result.colorScheme.accent})`}} />
          <div style={{padding:22}}>
            <div style={{display:"flex", gap:5, marginBottom:16, alignItems:"center"}}>
              {Object.entries(result.colorScheme).map(([n,c])=><div key={n} title={`${n}: ${c}`} style={{width:18,height:18,borderRadius:"50%",background:c,border:"2px solid rgba(255,255,255,0.12)"}} />)}
              <span style={{fontSize:"10px", color:"rgba(232,224,213,0.3)", marginLeft:4}}>{t.mktPalette}</span>
            </div>
            <div style={{color:result.colorScheme.text}}>
              <div style={{fontSize:"clamp(17px,3vw,28px)", fontWeight:"bold", lineHeight:1.2, marginBottom:7, color:result.colorScheme.primary}}>{result.headline}</div>
              <div style={{fontSize:"14px", marginBottom:9, opacity:0.8}}>{result.subheadline}</div>
              <div style={{fontSize:"13px", lineHeight:1.7, marginBottom:16, opacity:0.65}}>{result.body}</div>
              <div style={{display:"flex", gap:9, alignItems:"center", flexWrap:"wrap"}}>
                <div style={{padding:"9px 18px", borderRadius:8, background:result.colorScheme.accent, color:"#fff", fontWeight:"bold", fontSize:"13px"}}>{result.cta}</div>
                <div style={{display:"flex", gap:5, flexWrap:"wrap"}}>
                  {(result.hashtags||[]).map((tag,i)=><span key={i} style={{padding:"3px 9px", borderRadius:20, fontSize:"11px", background:"rgba(0,0,0,0.12)", color:result.colorScheme.primary}}>#{tag}</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:10}}>
          <button onClick={exportPNG} style={{...S.goldBtn, padding:"12px", fontSize:"13px"}}>{t.mktPng}</button>
          <CopyBtn text={result.imagePrompt} label={t.mktCopyPrompt} />
        </div>
        <div style={{display:"flex", gap:8}}>
          <button onClick={()=>{setResult(null); setImages([]);}} style={{...S.ghostBtn, flex:1, padding:"12px", fontSize:"13px"}}>{t.mktRegen}</button>
          <button onClick={()=>{setProduct(""); setDesc(""); setSlogan(""); setResult(null); setImages([]);}} style={{...S.goldBtn, flex:1, padding:"12px", fontSize:"13px"}}>{t.mktNew}</button>
        </div>
      </div>
    );
  }

  const [showPaywall, setShowPaywall] = useState(false);

  return (
    <div>
      <div style={{textAlign:"center", marginBottom:24}}>
        <h1 style={{fontSize:"clamp(22px,5vw,36px)", fontWeight:"normal", lineHeight:1.2, margin:"0 0 10px"}}>📢 <em style={{color:"#f0c040"}}>{t.tools.marketing.title}</em>{checkProStatus() && <ProBadge />}</h1>
        <p style={{color:"rgba(232,224,213,0.45)", fontSize:"14px", margin:0}}>{t.tools.marketing.desc}</p>
      </div>
      <UsageCounter toolId="marketing" />
      <UpgradeBanner onUpgrade={()=>alert("Pro upgrade - integrate with RevenueCat/Google Play")} />
      <div style={{display:"flex", flexDirection:"column", gap:16}}>
        <div>
          <label style={S.goldLabel}>{t.mktProduct}</label>
          <input value={product} onChange={e=>setProduct(e.target.value)} placeholder={t.mktProductPh} style={S.input} />
        </div>
        <div>
          <label style={S.goldLabel}>{t.mktDesc}</label>
          <textarea value={desc} onChange={e=>setDesc(e.target.value)} rows={3} placeholder={t.mktDescPh} style={{...S.input, resize:"vertical"}} />
        </div>
        <div>
          <label style={S.goldLabel}>{t.mktSlogan}</label>
          <input value={slogan} onChange={e=>setSlogan(e.target.value)} placeholder={t.mktSlogan} style={S.input} />
        </div>
        <label style={S.goldLabel}>{t.mktStyle}</label>
        <div className="grid-3" style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(120px,1fr))", gap:8, marginBottom:4}}>
          {["modern","bold","elegant","playful","corporate"].map(key=> (
            <button key={key} onClick={()=>setStyle(key)} style={{padding:"10px", textAlign:"left", borderRadius:10, background:style===key?"rgba(240,192,64,0.13)":"rgba(255,255,255,0.04)", border:style===key?"1px solid #f0c040":"1px solid rgba(255,255,255,0.1)", color:style===key?"#f0c040":"#e8e0d5", cursor:"pointer", fontFamily:"inherit"}}>
              <div style={{fontWeight:"bold", fontSize:"13px"}}>{t.styleNames[key]}</div>
              <div style={{fontSize:"11px", opacity:0.5}}>{t.styleDescs[key]}</div>
            </button>
          ))}
        </div>
        <label style={S.goldLabel}>{t.mktFormat}</label>
        <div style={{display:"flex", flexDirection:"column", gap:7, marginBottom:8}}>
          {t.formats.map(f=> (
            <button key={f.id} onClick={()=>setFormat(f.id)} style={{padding:"11px 15px", display:"flex", alignItems:"center", gap:12, borderRadius:10, background:format===f.id?"rgba(240,192,64,0.13)":"rgba(255,255,255,0.04)", border:format===f.id?"1px solid #f0c040":"1px solid rgba(255,255,255,0.1)", color:format===f.id?"#f0c040":"#e8e0d5", cursor:"pointer", fontFamily:"inherit", textAlign:"left"}}>
              <span style={{fontSize:18}}>{f.icon}</span>
              <div><div style={{fontWeight:"bold", fontSize:"13px"}}>{f.label}</div><div style={{fontSize:"11px", opacity:0.45}}>{f.size}</div></div>
              {format===f.id && <span style={{marginLeft:"auto"}}>✓</span>}
            </button>
          ))}
        </div>
        <button onClick={generate} disabled={loading||!product.trim()} style={{...S.goldBtn, padding:"14px", fontSize:"15px", opacity:loading||!product.trim()?0.5:1, cursor:loading||!product.trim()?"not-allowed":"pointer"}}>
          {loading ? t.mktGenerating : t.mktGenerate}
        </button>
        {loading && <Spinner size={52} label={t.loading} sub={t.loadingSub} />}
        {error && <div style={{padding:14, background:"rgba(255,80,80,0.1)", border:"1px solid rgba(255,80,80,0.3)", borderRadius:12, color:"#ff8080"}}>{error}</div>}
        <AdBanner />
      </div>
      {showPaywall && <PaywallModal t={t} toolName={t.tools.marketing.title} onClose={()=>setShowPaywall(false)} onUpgrade={()=>alert("Integrate with RevenueCat")} />}
    </div>
  );
}

/* ─── TOOL: VISUAL CREATOR ───────────────────────────────────── */
function VisualsTool({t, onSave}) {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("photo");
  const [ratio, setRatio] = useState("1:1");
  const [model, setModel] = useState("dall-e-3");
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [error, setError] = useState(null);

  const generate = async () => {
    if (!prompt.trim()) return;
    setLoading(true); setError(null); setImages([]);
    const r = t.visRatios.find(x=>x.id===ratio);
    const styleText = t.visStyles.find(s=>s.id===style)?.label || style;
    const fullPrompt = `${prompt}, ${styleText}, high quality, detailed, beautiful composition, professional lighting`;
    try {
      const srcs = await Promise.all(Array.from({length:4}, async (_,i)=> {
        try {
          return await aiImage(fullPrompt, {model});
        } catch { return null; }
      }));
      const valid = srcs.filter(Boolean);
      setImages(valid.map(src=>({src})));
      if (valid.length) onSave?.({tool:"visuals", title:prompt.slice(0,40), images:valid});
      if (valid.length === 0) throw new Error("All failed");
    } catch(e) { setError(t.error); }
    finally { setLoading(false); }
  };

  const surprise = () => {
    const ideas = [
      "A serene Japanese garden with cherry blossoms and a small bridge over a koi pond at golden hour",
      "A futuristic city floating in the clouds with neon lights and flying vehicles",
      "A cozy reading nook inside a giant treehouse with warm fairy lights and rain outside",
      "An astronaut riding a horse on Mars with Earth visible in the red sky",
      "A magical library with infinite shelves, glowing books, and a cat sleeping on a ladder",
    ];
    setPrompt(ideas[Math.floor(Math.random()*ideas.length)]);
  };

  return (
    <div>
      <div style={{textAlign:"center", marginBottom:24}}>
        <h1 style={{fontSize:"clamp(22px,5vw,36px)", fontWeight:"normal", lineHeight:1.2, margin:"0 0 10px"}}>🎨 <em style={{color:"#ff6b6b"}}>{t.tools.visuals.title}</em></h1>
        <p style={{color:"rgba(232,224,213,0.45)", fontSize:"14px", margin:0}}>{t.tools.visuals.desc}</p>
      </div>
      <div style={{display:"flex", flexDirection:"column", gap:16}}>
        <div>
          <label style={S.goldLabel}>{t.visPrompt}</label>
          <textarea value={prompt} onChange={e=>setPrompt(e.target.value)} rows={3} placeholder={t.visPromptPh} style={{...S.input, resize:"vertical"}} />
        </div>
        <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
          <button onClick={surprise} style={{...S.ghostBtn, padding:"8px 14px", fontSize:"12px"}}>{t.surprise}</button>
        </div>
        <label style={S.goldLabel}>{t.visStyle}</label>
        <div className="grid-3" style={{display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8}}>
          {t.visStyles.map(s=> (
            <button key={s.id} onClick={()=>setStyle(s.id)} style={{padding:"10px", borderRadius:10, background:style===s.id?"rgba(255,107,107,0.15)":"rgba(255,255,255,0.04)", border:style===s.id?"1px solid #ff6b6b":"1px solid rgba(255,255,255,0.1)", color:style===s.id?"#ff6b6b":"#e8e0d5", cursor:"pointer", fontFamily:"inherit", fontSize:"12px"}}>
              {s.label}
            </button>
          ))}
        </div>
        <label style={S.goldLabel}>{t.visRatio}</label>
        <div className="grid-4" style={{display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8}}>
          {t.visRatios.map(r=> (
            <button key={r.id} onClick={()=>setRatio(r.id)} style={{padding:"10px", borderRadius:10, background:ratio===r.id?"rgba(255,107,107,0.15)":"rgba(255,255,255,0.04)", border:ratio===r.id?"1px solid #ff6b6b":"1px solid rgba(255,255,255,0.1)", color:ratio===r.id?"#ff6b6b":"#e8e0d5", cursor:"pointer", fontFamily:"inherit", fontSize:"12px"}}>
              {r.label}
            </button>
          ))}
        </div>
        <label style={S.goldLabel}>{t.visModel}</label>
        <div style={{display:"flex", flexDirection:"column", gap:7}}>
          {t.visModels.map(m=> (
            <button key={m.id} onClick={()=>setModel(m.id)} style={{padding:"11px 15px", display:"flex", alignItems:"center", gap:12, borderRadius:10, background:model===m.id?"rgba(255,107,107,0.15)":"rgba(255,255,255,0.04)", border:model===m.id?"1px solid #ff6b6b":"1px solid rgba(255,255,255,0.1)", color:model===m.id?"#ff6b6b":"#e8e0d5", cursor:"pointer", fontFamily:"inherit", textAlign:"left"}}>
              <div style={{fontWeight:"bold", fontSize:"13px"}}>{m.label}</div>
              {model===m.id && <span style={{marginLeft:"auto"}}>✓</span>}
            </button>
          ))}
        </div>
        <button onClick={generate} disabled={loading||!prompt.trim()} style={{...S.goldBtn, padding:"14px", fontSize:"15px", opacity:loading||!prompt.trim()?0.5:1, cursor:loading||!prompt.trim()?"not-allowed":"pointer", background:"linear-gradient(135deg,#ff6b6b,#e07020)"}}>
          {loading ? t.visGenerating : t.visGenerate}
        </button>
        {loading && <Spinner size={52} label={t.loading} sub={t.loadingSub} />}
        {error && <div style={{padding:14, background:"rgba(255,80,80,0.1)", border:"1px solid rgba(255,80,80,0.3)", borderRadius:12, color:"#ff8080"}}>{error}</div>}
        {images.length>0 && (
          <div className="grid-2" style={{display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:8}}>
            {images.map((img,i)=> (
              <div key={i} style={{borderRadius:12, overflow:"hidden", position:"relative"}}>
                <img src={img.src} alt="" style={{width:"100%", display:"block", aspectRatio:ratio==="16:9"?"16/9":ratio==="9:16"?"9/16":"1/1", objectFit:"cover"}} />
                <div style={{position:"absolute", bottom:8, right:8, display:"flex", gap:6}}>
                  <a href={img.src} download={`visual-${i+1}.png`} style={{...S.goldBtn, padding:"6px 10px", fontSize:"11px", textDecoration:"none", display:"inline-block"}}>{t.download}</a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── TOOL: WRITER ───────────────────────────────────────────── */
function WriterTool({t, onSave}) {
  const [type, setType] = useState("email");
  const [tone, setTone] = useState("professional");
  const [topic, setTopic] = useState("");
  const [details, setDetails] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState(null);

  const generate = async () => {
    if (!topic.trim()) return;
    setLoading(true); setError(null); setResult("");
    const typeLabel = t.wriTypes.find(x=>x.id===type)?.label;
    const toneLabel = t.wriTones.find(x=>x.id===tone)?.label;
    const prompt = `Write a ${typeLabel} in a ${toneLabel} tone.
Topic: ${topic}
${details?`Include these details: ${details}`:""}
Write in ${langName(t)}. Make it ready to send/use. Only return the finished text, no explanations.`;
    try {
      const text = await aiText(prompt, {model:"gpt-4o-mini"});
      setResult(text.trim());
      onSave?.({tool:"writer", title:`${typeLabel}: ${topic.slice(0,30)}`, text: text.trim()});
    } catch(e) { setError(t.error); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <div style={{textAlign:"center", marginBottom:24}}>
        <h1 style={{fontSize:"clamp(22px,5vw,36px)", fontWeight:"normal", lineHeight:1.2, margin:"0 0 10px"}}>✍️ <em style={{color:"#4ecdc4"}}>{t.tools.writer.title}</em></h1>
        <p style={{color:"rgba(232,224,213,0.45)", fontSize:"14px", margin:0}}>{t.tools.writer.desc}</p>
      </div>
      <div style={{display:"flex", flexDirection:"column", gap:16}}>
        <label style={S.goldLabel}>{t.wriType}</label>
        <div className="grid-2" style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))", gap:8}}>
          {t.wriTypes.map(x=> (
            <button key={x.id} onClick={()=>setType(x.id)} style={{padding:"10px", borderRadius:10, background:type===x.id?"rgba(78,205,196,0.15)":"rgba(255,255,255,0.04)", border:type===x.id?"1px solid #4ecdc4":"1px solid rgba(255,255,255,0.1)", color:type===x.id?"#4ecdc4":"#e8e0d5", cursor:"pointer", fontFamily:"inherit", fontSize:"12px"}}>
              {x.label}
            </button>
          ))}
        </div>
        <label style={S.goldLabel}>{t.wriTone}</label>
        <div className="grid-3" style={{display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8}}>
          {t.wriTones.map(x=> (
            <button key={x.id} onClick={()=>setTone(x.id)} style={{padding:"10px", borderRadius:10, background:tone===x.id?"rgba(78,205,196,0.15)":"rgba(255,255,255,0.04)", border:tone===x.id?"1px solid #4ecdc4":"1px solid rgba(255,255,255,0.1)", color:tone===x.id?"#4ecdc4":"#e8e0d5", cursor:"pointer", fontFamily:"inherit", fontSize:"12px"}}>
              {x.label}
            </button>
          ))}
        </div>
        <div>
          <label style={S.goldLabel}>{t.wriTopic}</label>
          <input value={topic} onChange={e=>setTopic(e.target.value)} placeholder={t.wriTopicPh} style={S.input} />
        </div>
        <div>
          <label style={S.goldLabel}>{t.wriDetails}</label>
          <textarea value={details} onChange={e=>setDetails(e.target.value)} rows={2} placeholder={t.wriDetailsPh} style={{...S.input, resize:"vertical"}} />
        </div>
        <button onClick={generate} disabled={loading||!topic.trim()} style={{...S.goldBtn, padding:"14px", fontSize:"15px", opacity:loading||!topic.trim()?0.5:1, cursor:loading||!topic.trim()?"not-allowed":"pointer", background:"linear-gradient(135deg,#4ecdc4,#44a08d)"}}>
          {loading ? t.wriGenerating : t.wriGenerate}
        </button>
        {loading && <Spinner size={44} label={t.loading} sub={t.loadingSub} />}
        {error && <div style={{padding:14, background:"rgba(255,80,80,0.1)", border:"1px solid rgba(255,80,80,0.3)", borderRadius:12, color:"#ff8080"}}>{error}</div>}
        {result && (
          <div style={{...S.card, borderColor:"rgba(78,205,196,0.2)"}}>
            <div style={{whiteSpace:"pre-wrap", lineHeight:1.7, fontSize:"14px", color:"#e8e0d5", marginBottom:12}}>{result}</div>
            <CopyBtn text={result} label={t.copy} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── TOOL: KITCHEN ──────────────────────────────────────────── */
function KitchenTool({t, onSave}) {
  const [ingredients, setIngredients] = useState("");
  const [meal, setMeal] = useState("dinner");
  const [diet, setDiet] = useState("none");
  const [time, setTime] = useState("30");
  const [withImage, setWithImage] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [img, setImg] = useState(null);
  const [error, setError] = useState(null);

  const generate = async () => {
    if (!ingredients.trim()) return;
    setLoading(true); setError(null); setResult(""); setImg(null);
    const mealLabel = t.kitMeals.find(x=>x.id===meal)?.label;
    const dietLabel = t.kitDiets.find(x=>x.id===diet)?.label;
    const prompt = `Create a ${mealLabel} recipe using these ingredients: ${ingredients}.
Dietary notes: ${dietLabel}
Time available: ${time} minutes
Write in ${langName(t)}. Format:
TITLE: (catchy name)
INGREDIENTS: (list with amounts)
INSTRUCTIONS: (numbered steps)
TIPS: (1-2 cooking tips)
Only return the recipe, no extra text.`;
    try {
      const text = await aiText(prompt, {model:"gpt-4o-mini"});
      setResult(text.trim());
      onSave?.({tool:"kitchen", title:ingredients.slice(0,30), text:text.trim()});
      if (withImage) {
        try {
          const imgPrompt = `Professional food photography of ${ingredients.split(",")[0]} dish, appetizing, studio lighting, top-down angle, rustic table, 4k quality`;
          const src = await aiImage(imgPrompt, {model:"dall-e-3"});
          setImg(src);
        } catch {}
      }
    } catch(e) { setError(t.error); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <div style={{textAlign:"center", marginBottom:24}}>
        <h1 style={{fontSize:"clamp(22px,5vw,36px)", fontWeight:"normal", lineHeight:1.2, margin:"0 0 10px"}}>🍳 <em style={{color:"#e07020"}}>{t.tools.kitchen.title}</em></h1>
        <p style={{color:"rgba(232,224,213,0.45)", fontSize:"14px", margin:0}}>{t.tools.kitchen.desc}</p>
      </div>
      <div style={{display:"flex", flexDirection:"column", gap:16}}>
        <div>
          <label style={S.goldLabel}>{t.kitIngredients}</label>
          <textarea value={ingredients} onChange={e=>setIngredients(e.target.value)} rows={2} placeholder={t.kitIngredientsPh} style={{...S.input, resize:"vertical"}} />
        </div>
        <div className="grid-2" style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12}}>
          <div>
            <label style={S.goldLabel}>{t.kitMeal}</label>
            <select value={meal} onChange={e=>setMeal(e.target.value)} style={S.input}>
              {t.kitMeals.map(m=><option key={m.id} value={m.id} style={{background:"#1a1a2e"}}>{m.label}</option>)}
            </select>
          </div>
          <div>
            <label style={S.goldLabel}>{t.kitDiet}</label>
            <select value={diet} onChange={e=>setDiet(e.target.value)} style={S.input}>
              {t.kitDiets.map(m=><option key={m.id} value={m.id} style={{background:"#1a1a2e"}}>{m.label}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label style={S.goldLabel}>{t.kitTime}</label>
          <input type="number" value={time} onChange={e=>setTime(e.target.value)} placeholder={t.kitTimePh} style={S.input} />
        </div>
        <label style={{display:"flex", alignItems:"center", gap:8, fontSize:"13px", color:"rgba(232,224,213,0.6)", cursor:"pointer"}}>
          <input type="checkbox" checked={withImage} onChange={e=>setWithImage(e.target.checked)} style={{accentColor:"#e07020"}} />
          {t.kitImage}
        </label>
        <button onClick={generate} disabled={loading||!ingredients.trim()} style={{...S.goldBtn, padding:"14px", fontSize:"15px", opacity:loading||!ingredients.trim()?0.5:1, cursor:loading||!ingredients.trim()?"not-allowed":"pointer", background:"linear-gradient(135deg,#e07020,#ff8c42)"}}>
          {loading ? t.kitGenerating : t.kitGenerate}
        </button>
        {loading && <Spinner size={44} label={t.loading} sub={t.loadingSub} />}
        {error && <div style={{padding:14, background:"rgba(255,80,80,0.1)", border:"1px solid rgba(255,80,80,0.3)", borderRadius:12, color:"#ff8080"}}>{error}</div>}
        {result && (
          <div style={{...S.card, borderColor:"rgba(224,112,32,0.3)"}}>
            {img && <img src={img} alt="" style={{width:"100%", borderRadius:10, marginBottom:12, display:"block"}} />}
            <div style={{whiteSpace:"pre-wrap", lineHeight:1.7, fontSize:"14px", color:"#e8e0d5", marginBottom:12}}>{result}</div>
            <CopyBtn text={result} label={t.copy} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── TOOL: FITNESS ────────────────────────────────────────────── */
function FitnessTool({t, onSave}) {
  const [type, setType] = useState("workout");
  const [level, setLevel] = useState("beginner");
  const [duration, setDuration] = useState("20");
  const [focus, setFocus] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState(null);

  const generate = async () => {
    setLoading(true); setError(null); setResult("");
    const typeLabel = t.fitTypes.find(x=>x.id===type)?.label;
    const levelLabel = t.fitLevels.find(x=>x.id===level)?.label;
    const prompt = `Create a ${typeLabel} routine for ${levelLabel} level, lasting ${duration} minutes.
${focus?`Focus/Goal: ${focus}`:""}
Write in ${langName(t)}. Format with clear sections and timing. Only return the routine, no extra text.`;
    try {
      const text = await aiText(prompt, {model:"gpt-4o-mini"});
      setResult(text.trim());
      onSave?.({tool:"fitness", title:`${typeLabel} · ${duration}min`, text:text.trim()});
    } catch(e) { setError(t.error); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <div style={{textAlign:"center", marginBottom:24}}>
        <h1 style={{fontSize:"clamp(22px,5vw,36px)", fontWeight:"normal", lineHeight:1.2, margin:"0 0 10px"}}>💪 <em style={{color:"#45b7d1"}}>{t.tools.fitness.title}</em></h1>
        <p style={{color:"rgba(232,224,213,0.45)", fontSize:"14px", margin:0}}>{t.tools.fitness.desc}</p>
      </div>
      <div style={{display:"flex", flexDirection:"column", gap:16}}>
        <div className="grid-2" style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12}}>
          <div>
            <label style={S.goldLabel}>{t.fitType}</label>
            <select value={type} onChange={e=>setType(e.target.value)} style={S.input}>
              {t.fitTypes.map(m=><option key={m.id} value={m.id} style={{background:"#1a1a2e"}}>{m.label}</option>)}
            </select>
          </div>
          <div>
            <label style={S.goldLabel}>{t.fitLevel}</label>
            <select value={level} onChange={e=>setLevel(e.target.value)} style={S.input}>
              {t.fitLevels.map(m=><option key={m.id} value={m.id} style={{background:"#1a1a2e"}}>{m.label}</option>)}
            </select>
          </div>
        </div>
        <div className="grid-2" style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12}}>
          <div>
            <label style={S.goldLabel}>{t.fitDuration}</label>
            <input type="number" value={duration} onChange={e=>setDuration(e.target.value)} placeholder={t.fitDurationPh} style={S.input} />
          </div>
          <div>
            <label style={S.goldLabel}>{t.fitFocus}</label>
            <input value={focus} onChange={e=>setFocus(e.target.value)} placeholder={t.fitFocusPh} style={S.input} />
          </div>
        </div>
        <button onClick={generate} disabled={loading} style={{...S.goldBtn, padding:"14px", fontSize:"15px", opacity:loading?0.5:1, cursor:loading?"not-allowed":"pointer", background:"linear-gradient(135deg,#45b7d1,#2c8da8)"}}>
          {loading ? t.fitGenerating : t.fitGenerate}
        </button>
        {loading && <Spinner size={44} label={t.loading} sub={t.loadingSub} />}
        {error && <div style={{padding:14, background:"rgba(255,80,80,0.1)", border:"1px solid rgba(255,80,80,0.3)", borderRadius:12, color:"#ff8080"}}>{error}</div>}
        {result && (
          <div style={{...S.card, borderColor:"rgba(69,183,209,0.3)"}}>
            <div style={{whiteSpace:"pre-wrap", lineHeight:1.7, fontSize:"14px", color:"#e8e0d5", marginBottom:12}}>{result}</div>
            <CopyBtn text={result} label={t.copy} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── TOOL: TRAVEL ───────────────────────────────────────────── */
function TravelTool({t, onSave}) {
  const [dest, setDest] = useState("");
  const [days, setDays] = useState("3");
  const [budget, setBudget] = useState("moderate");
  const [interests, setInterests] = useState(["food","culture"]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const toggleInterest = (id) => {
    setInterests(prev=>prev.includes(id)?prev.filter(x=>x!==id):[...prev,id]);
  };

  const generate = async () => {
    if (!dest.trim()) return;
    setLoading(true); setError(null); setResult(null);
    const budgetLabel = t.travBudgets.find(x=>x.id===budget)?.label;
    const interestLabels = interests.map(id=>t.travInterestList.find(x=>x.id===id)?.label).filter(Boolean).join(", ");
    const prompt = `Create a ${days}-day travel itinerary for ${dest} with a ${budgetLabel} budget.
Interests: ${interestLabels}
Write in ${langName(t)}. Return JSON:
{"itinerary":[{"day":1,"activities":["morning activity","afternoon activity","evening activity"]}],"packing":["item1","item2","item3"],"tips":["tip1","tip2"]}
Only return JSON.`;
    try {
      const text = await aiText(prompt, {model:"gpt-4o-mini"});
      const cleaned = text.replace(/```json|```/g,"").trim();
      const parsed = JSON.parse(cleaned);
      setResult(parsed);
      onSave?.({tool:"travel", title:dest, result:parsed});
    } catch(e) { setError(t.error); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <div style={{textAlign:"center", marginBottom:24}}>
        <h1 style={{fontSize:"clamp(22px,5vw,36px)", fontWeight:"normal", lineHeight:1.2, margin:"0 0 10px"}}>✈️ <em style={{color:"#96ceb4"}}>{t.tools.travel.title}</em></h1>
        <p style={{color:"rgba(232,224,213,0.45)", fontSize:"14px", margin:0}}>{t.tools.travel.desc}</p>
      </div>
      <div style={{display:"flex", flexDirection:"column", gap:16}}>
        <div>
          <label style={S.goldLabel}>{t.travDest}</label>
          <input value={dest} onChange={e=>setDest(e.target.value)} placeholder={t.travDestPh} style={S.input} />
        </div>
        <div className="grid-2" style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12}}>
          <div>
            <label style={S.goldLabel}>{t.travDays}</label>
            <input type="number" value={days} onChange={e=>setDays(e.target.value)} placeholder={t.travDaysPh} style={S.input} />
          </div>
          <div>
            <label style={S.goldLabel}>{t.travBudget}</label>
            <select value={budget} onChange={e=>setBudget(e.target.value)} style={S.input}>
              {t.travBudgets.map(m=><option key={m.id} value={m.id} style={{background:"#1a1a2e"}}>{m.label}</option>)}
            </select>
          </div>
        </div>
        <label style={S.goldLabel}>{t.travInterests}</label>
        <div className="grid-3" style={{display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8}}>
          {t.travInterestList.map(x=> (
            <button key={x.id} onClick={()=>toggleInterest(x.id)} style={{padding:"10px", borderRadius:10, background:interests.includes(x.id)?"rgba(150,206,180,0.15)":"rgba(255,255,255,0.04)", border:interests.includes(x.id)?"1px solid #96ceb4":"1px solid rgba(255,255,255,0.1)", color:interests.includes(x.id)?"#96ceb4":"#e8e0d5", cursor:"pointer", fontFamily:"inherit", fontSize:"12px"}}>
              {x.label}
            </button>
          ))}
        </div>
        <button onClick={generate} disabled={loading||!dest.trim()} style={{...S.goldBtn, padding:"14px", fontSize:"15px", opacity:loading||!dest.trim()?0.5:1, cursor:loading||!dest.trim()?"not-allowed":"pointer", background:"linear-gradient(135deg,#96ceb4,#6b9c82)"}}>
          {loading ? t.travGenerating : t.travGenerate}
        </button>
        {loading && <Spinner size={44} label={t.loading} sub={t.loadingSub} />}
        {error && <div style={{padding:14, background:"rgba(255,80,80,0.1)", border:"1px solid rgba(255,80,80,0.3)", borderRadius:12, color:"#ff8080"}}>{error}</div>}
        {result && (
          <div style={{display:"flex", flexDirection:"column", gap:14}}>
            <div style={{...S.card, borderColor:"rgba(150,206,180,0.3)"}}>
              <h3 style={{color:"#96ceb4", margin:"0 0 10px", fontSize:"16px"}}>{t.travItinerary}</h3>
              {result.itinerary?.map((day,i)=> (
                <div key={i} style={{marginBottom:12}}>
                  <div style={{fontWeight:"bold", fontSize:"13px", color:"#f0c040", marginBottom:4}}>Day {day.day}</div>
                  <ul style={{margin:0, paddingLeft:18, fontSize:"13px", lineHeight:1.6, color:"rgba(232,224,213,0.8)"}}>
                    {day.activities?.map((a,j)=><li key={j}>{a}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <div style={{...S.card, borderColor:"rgba(150,206,180,0.3)"}}>
              <h3 style={{color:"#96ceb4", margin:"0 0 10px", fontSize:"16px"}}>{t.travPack}</h3>
              <ul style={{margin:0, paddingLeft:18, fontSize:"13px", lineHeight:1.6, color:"rgba(232,224,213,0.8)"}}>
                {result.packing?.map((a,j)=><li key={j}>{a}</li>)}
              </ul>
            </div>
            <div style={{...S.card, borderColor:"rgba(150,206,180,0.3)"}}>
              <h3 style={{color:"#96ceb4", margin:"0 0 10px", fontSize:"16px"}}>{t.travTips}</h3>
              <ul style={{margin:0, paddingLeft:18, fontSize:"13px", lineHeight:1.6, color:"rgba(232,224,213,0.8)"}}>
                {result.tips?.map((a,j)=><li key={j}>{a}</li>)}
              </ul>
            </div>
            <CopyBtn text={JSON.stringify(result,null,2)} label={t.copy} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── TOOL: STUDY ────────────────────────────────────────────── */
function StudyTool({t, onSave}) {
  const [mode, setMode] = useState("explain");
  const [topic, setTopic] = useState("");
  const [subject, setSubject] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState(null);

  const generate = async () => {
    if (!topic.trim()) return;
    setLoading(true); setError(null); setResult("");
    const modeLabel = t.studyModes.find(x=>x.id===mode)?.label;
    let prompt = "";
    if (mode === "explain") prompt = `Explain the following like I'm 5 years old (very simple, analogies, friendly tone):\n${topic}\nWrite in ${langName(t)}.`;
    else if (mode === "flashcards") prompt = `Create 5 flashcards (Q&A) from this content:\n${topic}\nWrite in ${langName(t)}. Format: Q: ... A: ...`;
    else if (mode === "quiz") prompt = `Create a 5-question multiple choice quiz from this content:\n${topic}\nWrite in ${langName(t)}. Show correct answers at the end.`;
    else if (mode === "summarize") prompt = `Summarize the following into bullet points:\n${topic}\nWrite in ${langName(t)}.`;
    else if (mode === "code") prompt = `Explain this code or debug it. If it looks like code, explain line by line. If it looks like an error description, suggest fixes.\n${topic}\nWrite in ${langName(t)}.`;
    if (subject) prompt += `\nSubject context: ${subject}`;
    try {
      const text = await aiText(prompt, {model:"gpt-4o-mini"});
      setResult(text.trim());
      onSave?.({tool:"study", title:`${modeLabel}: ${topic.slice(0,30)}`, text:text.trim()});
    } catch(e) { setError(t.error); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <div style={{textAlign:"center", marginBottom:24}}>
        <h1 style={{fontSize:"clamp(22px,5vw,36px)", fontWeight:"normal", lineHeight:1.2, margin:"0 0 10px"}}>📚 <em style={{color:"#d4a5a5"}}>{t.tools.study.title}</em></h1>
        <p style={{color:"rgba(232,224,213,0.45)", fontSize:"14px", margin:0}}>{t.tools.study.desc}</p>
      </div>
      <div style={{display:"flex", flexDirection:"column", gap:16}}>
        <label style={S.goldLabel}>{t.studyMode}</label>
        <div className="grid-2" style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:8}}>
          {t.studyModes.map(x=> (
            <button key={x.id} onClick={()=>setMode(x.id)} style={{padding:"10px", borderRadius:10, background:mode===x.id?"rgba(212,165,165,0.15)":"rgba(255,255,255,0.04)", border:mode===x.id?"1px solid #d4a5a5":"1px solid rgba(255,255,255,0.1)", color:mode===x.id?"#d4a5a5":"#e8e0d5", cursor:"pointer", fontFamily:"inherit", fontSize:"12px"}}>
              {x.label}
            </button>
          ))}
        </div>
        <div>
          <label style={S.goldLabel}>{t.studyTopic}</label>
          <textarea value={topic} onChange={e=>setTopic(e.target.value)} rows={4} placeholder={t.studyTopicPh} style={{...S.input, resize:"vertical"}} />
        </div>
        <div>
          <label style={S.goldLabel}>{t.studySubject}</label>
          <input value={subject} onChange={e=>setSubject(e.target.value)} placeholder={t.studySubjectPh} style={S.input} />
        </div>
        <button onClick={generate} disabled={loading||!topic.trim()} style={{...S.goldBtn, padding:"14px", fontSize:"15px", opacity:loading||!topic.trim()?0.5:1, cursor:loading||!topic.trim()?"not-allowed":"pointer", background:"linear-gradient(135deg,#d4a5a5,#b08080)"}}>
          {loading ? t.studyGenerating : t.studyGenerate}
        </button>
        {loading && <Spinner size={44} label={t.loading} sub={t.loadingSub} />}
        {error && <div style={{padding:14, background:"rgba(255,80,80,0.1)", border:"1px solid rgba(255,80,80,0.3)", borderRadius:12, color:"#ff8080"}}>{error}</div>}
        {result && (
          <div style={{...S.card, borderColor:"rgba(212,165,165,0.3)"}}>
            <div style={{whiteSpace:"pre-wrap", lineHeight:1.7, fontSize:"14px", color:"#e8e0d5", marginBottom:12}}>{result}</div>
            <CopyBtn text={result} label={t.copy} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── TOOL: LIFE HELPER ─────────────────────────────────────── */
function LifeTool({t, onSave}) {
  const [type, setType] = useState("proscons");
  const [topic, setTopic] = useState("");
  const [optA, setOptA] = useState("");
  const [optB, setOptB] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [dice, setDice] = useState(null);
  const [error, setError] = useState(null);

  const generate = async () => {
    if (!topic.trim()) return;
    setLoading(true); setError(null); setResult(""); setDice(null);
    const typeLabel = t.lifeTypes.find(x=>x.id===type)?.label;
    let prompt = "";
    if (type === "proscons") prompt = `Analyze pros and cons of: ${topic}\nWrite in ${langName(t)}. Format clearly with PROS and CONS sections.`;
    else if (type === "decide") prompt = `Help me decide: ${topic}\nWrite in ${langName(t)}. Give a clear recommendation with reasoning. Be decisive but fair.`;
    else if (type === "compare") prompt = `Compare "${optA || "Option A"}" vs "${optB || "Option B"}" regarding: ${topic}\nWrite in ${langName(t)}. Use a comparison table or clear sections.`;
    else if (type === "tip") prompt = `Give a practical everyday life tip about: ${topic}\nWrite in ${langName(t)}. Make it actionable and concise.`;
    try {
      const text = await aiText(prompt, {model:"gpt-4o-mini"});
      setResult(text.trim());
      onSave?.({tool:"life", title:`${typeLabel}: ${topic.slice(0,30)}`, text:text.trim()});
    } catch(e) { setError(t.error); }
    finally { setLoading(false); }
  };

  const rollDice = () => {
    setDice(Math.random() > 0.5 ? (optA || "Option A") : (optB || "Option B"));
    setTimeout(()=>setDice(null), 3000);
  };

  return (
    <div>
      <div style={{textAlign:"center", marginBottom:24}}>
        <h1 style={{fontSize:"clamp(22px,5vw,36px)", fontWeight:"normal", lineHeight:1.2, margin:"0 0 10px"}}>🧭 <em style={{color:"#9b59b6"}}>{t.tools.life.title}</em></h1>
        <p style={{color:"rgba(232,224,213,0.45)", fontSize:"14px", margin:0}}>{t.tools.life.desc}</p>
      </div>
      <div style={{display:"flex", flexDirection:"column", gap:16}}>
        <label style={S.goldLabel}>{t.lifeType}</label>
        <div className="grid-2" style={{display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:8}}>
          {t.lifeTypes.map(x=> (
            <button key={x.id} onClick={()=>setType(x.id)} style={{padding:"10px", borderRadius:10, background:type===x.id?"rgba(155,89,182,0.15)":"rgba(255,255,255,0.04)", border:type===x.id?"1px solid #9b59b6":"1px solid rgba(255,255,255,0.1)", color:type===x.id?"#9b59b6":"#e8e0d5", cursor:"pointer", fontFamily:"inherit", fontSize:"12px"}}>
              {x.label}
            </button>
          ))}
        </div>
        <div>
          <label style={S.goldLabel}>{t.lifeTopic}</label>
          <input value={topic} onChange={e=>setTopic(e.target.value)} placeholder={t.lifeTopicPh} style={S.input} />
        </div>
        {type === "compare" && (
          <div className="grid-2" style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12}}>
            <div>
              <label style={S.goldLabel}>{t.lifeOptionA}</label>
              <input value={optA} onChange={e=>setOptA(e.target.value)} placeholder="A" style={S.input} />
            </div>
            <div>
              <label style={S.goldLabel}>{t.lifeOptionB}</label>
              <input value={optB} onChange={e=>setOptB(e.target.value)} placeholder="B" style={S.input} />
            </div>
          </div>
        )}
        {type === "decide" && (
          <div className="grid-2" style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12}}>
            <div>
              <label style={S.goldLabel}>{t.lifeOptionA}</label>
              <input value={optA} onChange={e=>setOptA(e.target.value)} placeholder="A" style={S.input} />
            </div>
            <div>
              <label style={S.goldLabel}>{t.lifeOptionB}</label>
              <input value={optB} onChange={e=>setOptB(e.target.value)} placeholder="B" style={S.input} />
            </div>
            <button onClick={rollDice} disabled={dice} style={{...S.goldBtn, gridColumn:"1 / -1", padding:"10px", fontSize:"13px", background:"linear-gradient(135deg,#9b59b6,#8e44ad)"}}>
              {dice ? `🎲 ${dice}` : t.lifeRoll}
            </button>
          </div>
        )}
        <button onClick={generate} disabled={loading||!topic.trim()} style={{...S.goldBtn, padding:"14px", fontSize:"15px", opacity:loading||!topic.trim()?0.5:1, cursor:loading||!topic.trim()?"not-allowed":"pointer", background:"linear-gradient(135deg,#9b59b6,#8e44ad)"}}>
          {loading ? t.lifeGenerating : t.lifeGenerate}
        </button>
        {loading && <Spinner size={44} label={t.loading} sub={t.loadingSub} />}
        {error && <div style={{padding:14, background:"rgba(255,80,80,0.1)", border:"1px solid rgba(255,80,80,0.3)", borderRadius:12, color:"#ff8080"}}>{error}</div>}
        {result && (
          <div style={{...S.card, borderColor:"rgba(155,89,182,0.3)"}}>
            <div style={{whiteSpace:"pre-wrap", lineHeight:1.7, fontSize:"14px", color:"#e8e0d5", marginBottom:12}}>{result}</div>
            <CopyBtn text={result} label={t.copy} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── TOOL: STORIES & AUDIO ─────────────────────────────────── */
function StoriesTool({t, onSave}) {
  const [type, setType] = useState("bedtime");
  const [theme, setTheme] = useState("");
  const [length, setLength] = useState("medium");
  const [voice, setVoice] = useState("nova");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [audioUrl, setAudioUrl] = useState(null);
  const [audioLoading, setAudioLoading] = useState(false);
  const [error, setError] = useState(null);
  const audioRef = useRef(null);

  const generate = async () => {
    setLoading(true); setError(null); setResult(""); setAudioUrl(null);
    const typeLabel = t.storyTypes.find(x=>x.id===type)?.label;
    const lenMap = {short:"150 words", medium:"300 words", long:"500 words"};
    const prompt = `Create a ${typeLabel} about: ${theme || "something delightful"}
Length: ${lenMap[length]}
Write in ${langName(t)}. Make it engaging and beautiful.`;
    try {
      const text = await aiText(prompt, {model:"gpt-4o-mini"});
      setResult(text.trim());
      onSave?.({tool:"stories", title:`${typeLabel}: ${theme.slice(0,30)||"untitled"}`, text:text.trim()});
    } catch(e) { setError(t.error); }
    finally { setLoading(false); }
  };

  const readAloud = async () => {
    if (!result || audioLoading) return;
    if (audioUrl) { audioRef.current?.play(); return; }
    setAudioLoading(true);
    try {
      const url = await aiSpeech(result, {voice, model:"tts-1"});
      setAudioUrl(url);
      setTimeout(()=>audioRef.current?.play(), 300);
    } catch(e) { console.error(e); }
    finally { setAudioLoading(false); }
  };

  const stopAudio = () => {
    audioRef.current?.pause();
    audioRef.current.currentTime = 0;
  };

  return (
    <div>
      <div style={{textAlign:"center", marginBottom:24}}>
        <h1 style={{fontSize:"clamp(22px,5vw,36px)", fontWeight:"normal", lineHeight:1.2, margin:"0 0 10px"}}>📖 <em style={{color:"#f7dc6f"}}>{t.tools.stories.title}</em></h1>
        <p style={{color:"rgba(232,224,213,0.45)", fontSize:"14px", margin:0}}>{t.tools.stories.desc}</p>
      </div>
      <div style={{display:"flex", flexDirection:"column", gap:16}}>
        <label style={S.goldLabel}>{t.storyType}</label>
        <div className="grid-2" style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))", gap:8}}>
          {t.storyTypes.map(x=> (
            <button key={x.id} onClick={()=>setType(x.id)} style={{padding:"10px", borderRadius:10, background:type===x.id?"rgba(247,220,111,0.15)":"rgba(255,255,255,0.04)", border:type===x.id?"1px solid #f7dc6f":"1px solid rgba(255,255,255,0.1)", color:type===x.id?"#f7dc6f":"#e8e0d5", cursor:"pointer", fontFamily:"inherit", fontSize:"12px"}}>
              {x.label}
            </button>
          ))}
        </div>
        <div>
          <label style={S.goldLabel}>{t.storyTheme}</label>
          <input value={theme} onChange={e=>setTheme(e.target.value)} placeholder={t.storyThemePh} style={S.input} />
        </div>
        <div className="grid-2" style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12}}>
          <div>
            <label style={S.goldLabel}>{t.storyLength}</label>
            <select value={length} onChange={e=>setLength(e.target.value)} style={S.input}>
              {t.storyLengths.map(m=><option key={m.id} value={m.id} style={{background:"#1a1a2e"}}>{m.label}</option>)}
            </select>
          </div>
          <div>
            <label style={S.goldLabel}>{t.storyVoice}</label>
            <select value={voice} onChange={e=>setVoice(e.target.value)} style={S.input}>
              {t.storyVoices.map(m=><option key={m.id} value={m.id} style={{background:"#1a1a2e"}}>{m.label}</option>)}
            </select>
          </div>
        </div>
        <button onClick={generate} disabled={loading} style={{...S.goldBtn, padding:"14px", fontSize:"15px", opacity:loading?0.5:1, cursor:loading?"not-allowed":"pointer", background:"linear-gradient(135deg,#f7dc6f,#d4ac0d)"}}>
          {loading ? t.storyGenerating : t.storyGenerate}
        </button>
        {loading && <Spinner size={44} label={t.loading} sub={t.loadingSub} />}
        {error && <div style={{padding:14, background:"rgba(255,80,80,0.1)", border:"1px solid rgba(255,80,80,0.3)", borderRadius:12, color:"#ff8080"}}>{error}</div>}
        {result && (
          <div style={{...S.card, borderColor:"rgba(247,220,111,0.3)"}}>
            <div style={{whiteSpace:"pre-wrap", lineHeight:1.7, fontSize:"14px", color:"#e8e0d5", marginBottom:12}}>{result}</div>
            <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
              <CopyBtn text={result} label={t.copy} />
              <button onClick={readAloud} disabled={audioLoading} style={{...S.goldBtn, padding:"8px 14px", fontSize:"12px", background:"linear-gradient(135deg,#f7dc6f,#d4ac0d)", opacity:audioLoading?0.6:1}}>
                {audioLoading ? "🔊 Loading voice..." : t.readAloud}
              </button>
              {audioUrl && <button onClick={stopAudio} style={{...S.ghostBtn, padding:"8px 14px", fontSize:"12px"}}>{t.stopAudio}</button>}
            </div>
            {audioUrl && <audio ref={audioRef} src={audioUrl} controls style={{width:"100%", marginTop:10}} />}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── TOOL: VIDEO ────────────────────────────────────────────── */
function VideoTool({t, onSave}) {
  const [product, setProduct] = useState("");
  const [style, setStyle] = useState("cinematic");
  const [model, setModel] = useState("wan-ai/wan2.2-t2v-a14b");
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState(null);
  const [error, setError] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    let interval;
    if (loading) { setElapsed(0); interval = setInterval(()=>setElapsed(e=>e+1),1000); }
    return ()=>clearInterval(interval);
  }, [loading]);

  const generate = async () => {
    if (!product.trim()) return;
    setLoading(true); setError(false); setVideoUrl(null);
    const styleDesc = {
      cinematic: "cinematic marketing video, dramatic lighting, slow motion, 4k quality, movie trailer style",
      social: "dynamic social media video, fast cuts, trendy, vibrant colors, energetic motion",
      product: "clean product showcase video, white studio background, professional commercial style",
      lifestyle: "lifestyle video, happy people, natural lighting, emotional, authentic moments",
    };
    const prompt = `Create a detailed English video generation prompt for: "${product}". Style: ${styleDesc[style]}. Describe a short 5-10 second marketing scene in vivid detail. Only return the prompt text.`;
    try {
      const videoPrompt = await aiText(prompt, {model:"gpt-4o-mini"});
      const src = await aiVideo(videoPrompt.trim(), {model});
      setVideoUrl(src);
      onSave?.({tool:"video", title:product.slice(0,40), video:src});
    } catch(e) { console.error(e); setError(true); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <div style={{textAlign:"center", marginBottom:24}}>
        <h1 style={{fontSize:"clamp(22px,5vw,36px)", fontWeight:"normal", lineHeight:1.2, margin:"0 0 10px"}}>🎬 <em style={{color:"#e74c3c"}}>{t.tools.video.title}</em></h1>
        <p style={{color:"rgba(232,224,213,0.45)", fontSize:"14px", margin:0}}>{t.tools.video.desc}</p>
      </div>
      <div style={{padding:"12px 16px", borderRadius:10, background:"rgba(231,76,60,0.07)", border:"1px solid rgba(231,76,60,0.2)", marginBottom:22, fontSize:"12px", color:"rgba(232,224,213,0.6)", lineHeight:1.6}}>
        {t.vidNote}
      </div>
      <div style={{display:"flex", flexDirection:"column", gap:18}}>
        <div>
          <label style={S.goldLabel}>{t.vidProduct}</label>
          <input value={product} onChange={e=>setProduct(e.target.value)} placeholder={t.vidProductPh} style={S.input} />
        </div>
        <label style={S.goldLabel}>{t.vidStyle}</label>
        <div className="grid-2" style={{display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:8}}>
          {t.vidStyles.map(vs=> (
            <button key={vs.id} onClick={()=>setStyle(vs.id)} style={{padding:"12px", textAlign:"left", borderRadius:10, background:style===vs.id?"rgba(231,76,60,0.13)":"rgba(255,255,255,0.04)", border:style===vs.id?"1px solid #e74c3c":"1px solid rgba(255,255,255,0.1)", color:style===vs.id?"#e74c3c":"#e8e0d5", cursor:"pointer", fontFamily:"inherit"}}>
              <div style={{fontWeight:"bold", fontSize:"13px", marginBottom:3}}>{vs.label}</div>
              <div style={{fontSize:"11px", opacity:0.5}}>{vs.desc}</div>
            </button>
          ))}
        </div>
        <label style={S.goldLabel}>{t.vidModel}</label>
        <div style={{display:"flex", flexDirection:"column", gap:7}}>
          {t.vidModels.map(m=> (
            <button key={m.id} onClick={()=>setModel(m.id)} style={{padding:"11px 15px", display:"flex", alignItems:"center", gap:12, borderRadius:10, background:model===m.id?"rgba(231,76,60,0.13)":"rgba(255,255,255,0.04)", border:model===m.id?"1px solid #e74c3c":"1px solid rgba(255,255,255,0.1)", color:model===m.id?"#e74c3c":"#e8e0d5", cursor:"pointer", fontFamily:"inherit", textAlign:"left"}}>
              <div style={{flex:1}}>
                <div style={{fontWeight:"bold", fontSize:"13px"}}>{m.label}</div>
              </div>
              <span style={{fontSize:"12px", padding:"3px 8px", borderRadius:6, background:"rgba(255,255,255,0.08)"}}>{m.badge}</span>
              {model===m.id && <span>✓</span>}
            </button>
          ))}
        </div>
        <button onClick={generate} disabled={loading||!product.trim()} style={{...S.goldBtn, padding:"15px", fontSize:"15px", opacity:loading||!product.trim()?0.5:1, cursor:loading||!product.trim()?"not-allowed":"pointer", background:"linear-gradient(135deg,#e74c3c,#c0392b)"}}>
          {loading ? `${t.vidGenerating} (${elapsed}s)` : t.vidGenerate}
        </button>
        {loading && (
          <div style={{textAlign:"center", padding:"20px 0"}}>
            <Spinner size={56} label={t.vidGenerating} sub={`${elapsed}s elapsed`} />
          </div>
        )}
        {error && <div style={{padding:14, background:"rgba(255,80,80,0.1)", border:"1px solid rgba(255,80,80,0.3)", borderRadius:12, color:"#ff8080"}}>{t.vidError}</div>}
        {videoUrl && !loading && (
          <div style={{borderRadius:14, overflow:"hidden", background:"rgba(0,0,0,0.3)", border:"1px solid rgba(231,76,60,0.3)"}}>
            <div style={{padding:"10px 16px", background:"rgba(231,76,60,0.1)", borderBottom:"1px solid rgba(231,76,60,0.2)", display:"flex", alignItems:"center", justifyContent:"space-between"}}>
              <span style={{color:"#e74c3c", fontSize:"13px", fontWeight:"bold"}}>{t.vidReady}</span>
              <a href={videoUrl} download style={{...S.goldBtn, padding:"7px 14px", fontSize:"12px", textDecoration:"none", display:"inline-block"}}>{t.vidDownload}</a>
            </div>
            <div style={{padding:12}}>
              <video src={videoUrl} controls autoPlay loop muted style={{width:"100%", borderRadius:10, display:"block", maxHeight:400}} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── HISTORY VIEW ───────────────────────────────────────────── */
function HistoryView({t, history, onClear, onLoad}) {
  if (history.length === 0) {
    return (
      <div style={{textAlign:"center", padding:"48px", color:"rgba(232,224,213,0.4)"}}>
        <p>{t.historyEmpty}</p>
      </div>
    );
  }
  return (
    <div>
      <h2 style={{fontWeight:"normal", margin:"0 0 18px", color:"#f0c040"}}>{t.history}</h2>
      {history.map((entry,i)=> (
        <div key={entry.id || i} onClick={()=>onLoad?.(entry)} style={{background:"rgba(255,255,255,0.04)", border:"1px solid rgba(240,192,64,0.18)", borderRadius:12, padding:13, marginBottom:9, cursor:"pointer"}}
          onMouseEnter={e=>e.currentTarget.style.borderColor="rgba(240,192,64,0.45)"}
          onMouseLeave={e=>e.currentTarget.style.borderColor="rgba(240,192,64,0.18)"}
        >
          <div style={{display:"flex", gap:11, alignItems:"center"}}>
            {entry.images?.[0] && <img src={entry.images[0]} style={{width:50, height:50, borderRadius:8, objectFit:"cover"}} alt="" />}
            <div style={{flex:1, minWidth:0}}>
              <div style={{fontWeight:"bold", fontSize:"13px", color:"#f0c040", marginBottom:2}}>
                {TOOLS.find(x=>x.id===entry.tool)?.icon || "✦"} {entry.title || entry.tool}
              </div>
              <div style={{fontSize:"12px", opacity:0.6, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap"}}>
                {entry.text?.slice(0,60) || entry.result?.headline || ""}
              </div>
              <div style={{fontSize:"10px", opacity:0.35, marginTop:2}}>
                {entry.date} · {LANGUAGES.find(l=>l.code===entry.lang)?.flag || "🌐"}
              </div>
            </div>
            <span style={{color:"rgba(240,192,64,0.5)", fontSize:18}}>›</span>
          </div>
        </div>
      ))}
      <button onClick={onClear} style={{...S.ghostBtn, padding:"7px 13px", fontSize:"12px", marginTop:5, color:"rgba(255,100,100,0.6)", border:"1px solid rgba(255,100,100,0.2)"}}>{t.historyClear}</button>
    </div>
  );
}

/* ─── UTILS ──────────────────────────────────────────────────── */
function langName(t) {
  // crude but works for prompt language instruction
  if (t.appName === "EverydayAI") return "English";
  if (t.appTagline.includes("Magyar")) return "Hungarian";
  if (t.appTagline.includes("compañero")) return "Spanish";
  if (t.appTagline.includes("Begleiter")) return "German";
  if (t.appTagline.includes("compagno")) return "Italian";
  return "English";
}

/* ─── MAIN APP ───────────────────────────────────────────────── */
export default function App() {
  const {ready: puterReady, error: puterError} = usePuter();
  const [lang, setLang] = useState("en");
  const [langOpen, setLangOpen] = useState(false);
  const [tool, setTool] = useState("marketing");
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState(()=>{try{return JSON.parse(localStorage.getItem(HISTORY_KEY))||[];}catch{return[];}});
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const t = T[lang];
  const currentLang = LANGUAGES.find(l=>l.code===lang);

  const addHistory = useCallback((entry)=>{
    const item = {...entry, id:Date.now(), date:new Date().toLocaleDateString(), lang};
    const next = [item, ...history].slice(0,50);
    setHistory(next);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  },[history, lang]);

  const clearHistory = ()=>{setHistory([]); localStorage.removeItem(HISTORY_KEY);};

  const loadHistory = (entry)=>{
    setTool(entry.tool || "marketing");
    setShowHistory(false);
    setSidebarOpen(false);
  };

  if (puterError) {
    return (
      <div style={{minHeight:"100vh", background:"linear-gradient(135deg,#0f0f1a 0%,#1a1a2e 50%,#16213e 100%)", display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:16, padding:20}}>
        <div style={{fontSize:48}}>⚠️</div>
        <p style={{color:"#ff8080", fontSize:"16px", textAlign:"center", maxWidth:400}}>Failed to load Puter.js.<br/>Please check your internet connection and disable any script blockers.</p>
        <button onClick={()=>window.location.reload()} style={{...S.goldBtn, padding:"10px 20px", fontSize:"13px"}}>Retry</button>
      </div>
    );
  }

  if (!puterReady) {
    return (
      <div style={{minHeight:"100vh", background:"linear-gradient(135deg,#0f0f1a 0%,#1a1a2e 50%,#16213e 100%)", display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:16}}>
        <Spinner size={60} label="Loading Puter.js..." sub="Free AI powering up" />
        <p style={{color:"rgba(232,224,213,0.3)", fontSize:"12px"}}>No API keys needed · User-pays model</p>
      </div>
    );
  }

  return (
    <div style={{minHeight:"100vh", background:"linear-gradient(135deg,#0f0f1a 0%,#1a1a2e 50%,#16213e 100%)", fontFamily:"'Georgia','Times New Roman',serif", color:"#e8e0d5", display:"flex"}}>
      {/* Desktop Sidebar */}
      <aside className="sidebar-desktop" style={{
        width:72, minWidth:72,
        background:"rgba(0,0,0,0.35)", borderRight:"1px solid rgba(255,200,100,0.12)",
        display:"flex", flexDirection:"column", padding:"14px 8px", gap:4,
        position:"sticky", top:0, left:0, height:"100vh", zIndex:100,
        overflow:"hidden"
      }}>
        <div style={{display:"flex", alignItems:"center", justifyContent:"center", marginBottom:14}}>
          <div style={{width:32, height:32, background:"linear-gradient(135deg,#f0c040,#e07020)", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16}}>✦</div>
        </div>
        {TOOLS.map(tl=> (
          <button key={tl.id} onClick={()=>{setTool(tl.id); setShowHistory(false);}} title={t.tools[tl.id]?.title || tl.id} style={{
            display:"flex", alignItems:"center", justifyContent:"center",
            padding:"10px", borderRadius:10, fontFamily:"inherit", fontSize:"12px", cursor:"pointer", border:"none",
            background:tool===tl.id?`${tl.color}22`:"transparent", color:tool===tl.id?tl.color:"rgba(232,224,213,0.55)",
            transition:"all 0.15s"
          }}>
            <span style={{fontSize:20}}>{tl.icon}</span>
          </button>
        ))}
        <div style={{flex:1}} />
        <button onClick={()=>{setShowHistory(!showHistory);}} title={t.history} style={{
          display:"flex", alignItems:"center", justifyContent:"center",
          padding:"10px", borderRadius:10, fontFamily:"inherit", fontSize:"12px", cursor:"pointer", border:"none",
          background:showHistory?"rgba(240,192,64,0.12)":"transparent", color:showHistory?"#f0c040":"rgba(232,224,213,0.55)"
        }}>
          <span style={{fontSize:20}}>📂</span>
        </button>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="sidebar-mobile" style={{
        position:"fixed", bottom:0, left:0, right:0,
        background:"rgba(15,15,26,0.95)", backdropFilter:"blur(12px)",
        borderTop:"1px solid rgba(255,200,100,0.15)",
        display:"flex", justifyContent:"space-around", alignItems:"center",
        padding:"6px 4px calc(6px + env(safe-area-inset-bottom))", zIndex:200,
        overflowX:"auto", WebkitOverflowScrolling:"touch"
      }}>
        {TOOLS.slice(0,5).map(tl=> (
          <button key={tl.id} onClick={()=>{setTool(tl.id); setShowHistory(false);}} style={{
            display:"flex", flexDirection:"column", alignItems:"center", gap:2,
            padding:"4px 6px", borderRadius:8, fontFamily:"inherit", fontSize:"10px", cursor:"pointer", border:"none", minWidth:52,
            background:tool===tl.id?`${tl.color}22`:"transparent", color:tool===tl.id?tl.color:"rgba(232,224,213,0.55)"
          }}>
            <span style={{fontSize:20}}>{tl.icon}</span>
            <span style={{fontSize:"9px", whiteSpace:"nowrap"}}>{t.tools[tl.id]?.title?.slice(0,6) || tl.id.slice(0,6)}</span>
          </button>
        ))}
        <button onClick={()=>{setTool("video"); setShowHistory(false);}} style={{
          display:"flex", flexDirection:"column", alignItems:"center", gap:2,
          padding:"4px 6px", borderRadius:8, fontFamily:"inherit", fontSize:"10px", cursor:"pointer", border:"none", minWidth:52,
          background:tool==="video"?`rgba(231,76,60,0.22)`:"transparent", color:tool==="video"?"#e74c3c":"rgba(232,224,213,0.55)"
        }}>
          <span style={{fontSize:20}}>🎬</span>
          <span style={{fontSize:"9px"}}>Video</span>
        </button>
        <button onClick={()=>{setShowHistory(!showHistory);}} style={{
          display:"flex", flexDirection:"column", alignItems:"center", gap:2,
          padding:"4px 6px", borderRadius:8, fontFamily:"inherit", fontSize:"10px", cursor:"pointer", border:"none", minWidth:52,
          background:showHistory?"rgba(240,192,64,0.12)":"transparent", color:showHistory?"#f0c040":"rgba(232,224,213,0.55)"
        }}>
          <span style={{fontSize:20}}>📂</span>
          <span style={{fontSize:"9px"}}>{t.history?.replace("📂 ","")?.slice(0,6) || "Hist"}</span>
        </button>
      </nav>

      {/* Main content */}
      <div style={{flex:1, minWidth:0}}>
        {/* Header */}
        <div className="safe-top" style={{borderBottom:"1px solid rgba(255,200,100,0.12)", padding:"14px 18px", display:"flex", alignItems:"center", justifyContent:"space-between", background:"rgba(0,0,0,0.25)", position:"sticky", top:0, zIndex:80}}>
          <div style={{display:"flex", alignItems:"center", gap:10}}>
            <span className="header-title" style={{fontSize:"17px", fontWeight:"bold", color:"#f0c040", letterSpacing:"0.06em"}}>{t.appName}</span>
            <span style={{fontSize:"11px", color:"rgba(232,224,213,0.3)"}} className="tagline">{t.appTagline}</span>
          </div>
          <button onClick={()=>{const p=!checkProStatus();localStorage.setItem("everydayai_pro",p);window.location.reload();}} style={{padding:"5px 10px",fontSize:"11px",borderRadius:8,fontFamily:"inherit",background:checkProStatus()?"rgba(240,192,64,0.2)":"rgba(255,255,255,0.05)",border:"1px solid rgba(240,192,64,0.3)",color:checkProStatus()?"#f0c040":"rgba(232,224,213,0.5)",cursor:"pointer"}}>
            {checkProStatus()?"✦ PRO ON":"✦ PRO OFF"}
          </button>
          <div style={{position:"relative"}}>
            <button onClick={()=>setLangOpen(o=>!o)} style={{padding:"5px 10px", fontSize:"12px", borderRadius:8, fontFamily:"inherit", background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.15)", color:"#e8e0d5", cursor:"pointer", display:"flex", alignItems:"center", gap:5}}>
              <span>{currentLang?.flag}</span><span style={{fontSize:"11px"}}>{currentLang?.label}</span><span style={{fontSize:"9px", opacity:0.5}}>▾</span>
            </button>
            {langOpen && (
              <div style={{position:"absolute", top:"calc(100% + 6px)", right:0, background:"#1a1a2e", border:"1px solid rgba(240,192,64,0.25)", borderRadius:10, overflow:"hidden", zIndex:200, minWidth:130, boxShadow:"0 12px 32px rgba(0,0,0,0.5)"}}>
                {LANGUAGES.map(l=> (
                  <button key={l.code} onClick={()=>{setLang(l.code); setLangOpen(false);}} style={{display:"flex", alignItems:"center", gap:9, width:"100%", padding:"9px 13px", fontSize:"12px", background:lang===l.code?"rgba(240,192,64,0.13)":"transparent", border:"none", borderBottom:"1px solid rgba(255,255,255,0.06)", color:lang===l.code?"#f0c040":"#e8e0d5", cursor:"pointer", fontFamily:"inherit", textAlign:"left"}}>
                    <span style={{fontSize:"16px"}}>{l.flag}</span><span>{l.label}</span>{lang===l.code&&<span style={{marginLeft:"auto", fontSize:11}}>✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="main-pad safe-bottom" style={{maxWidth:720, margin:"0 auto", padding:"28px 18px 100px"}}>
          {showHistory ? (
            <HistoryView t={t} history={history} onClear={clearHistory} onLoad={loadHistory} />
          ) : (
            <>
              {tool === "marketing" && <MarketingTool t={t} lang={lang} onSave={addHistory} />}
              {tool === "visuals"   && <VisualsTool   t={t} onSave={addHistory} />}
              {tool === "writer"    && <WriterTool    t={t} onSave={addHistory} />}
              {tool === "kitchen"   && <KitchenTool   t={t} onSave={addHistory} />}
              {tool === "fitness"   && <FitnessTool   t={t} onSave={addHistory} />}
              {tool === "travel"    && <TravelTool    t={t} onSave={addHistory} />}
              {tool === "study"     && <StudyTool     t={t} onSave={addHistory} />}
              {tool === "life"      && <LifeTool      t={t} onSave={addHistory} />}
              {tool === "stories"   && <StoriesTool   t={t} onSave={addHistory} />}
              {tool === "video"     && <VideoTool     t={t} onSave={addHistory} />}
            </>
          )}
        </div>
      </div>

      {langOpen && <div onClick={()=>setLangOpen(false)} style={{position:"fixed", inset:0, zIndex:99}} />}
      <style>{`
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        *{box-sizing:border-box}
        input::placeholder,textarea::placeholder{color:rgba(232,224,213,0.2)}
        textarea{font-family:inherit}

        /* ── Responsive utilities ── */
        @media (max-width: 768px) {
          .sidebar-desktop { display: none !important; }
          .sidebar-mobile  { display: flex !important; }
          .main-pad        { padding: 18px 12px !important; }
          .grid-2          { grid-template-columns: 1fr !important; }
          .grid-3          { grid-template-columns: repeat(2, 1fr) !important; }
          .grid-4          { grid-template-columns: repeat(2, 1fr) !important; }
          .header-title    { font-size: 15px !important; }
          .tagline         { display: none !important; }
          .tool-title      { font-size: clamp(18px, 6vw, 28px) !important; }
        }
        @media (min-width: 769px) {
          .sidebar-desktop { display: flex !important; }
          .sidebar-mobile  { display: none !important; }
        }
        @media (max-width: 480px) {
          .grid-3 { grid-template-columns: 1fr !important; }
          .grid-4 { grid-template-columns: 1fr 1fr !important; }
        }
        /* Prevent zoom on iOS inputs */
        input, textarea, select { font-size: 16px; }
        /* Smooth scrolling */
        html, body { -webkit-overflow-scrolling: touch; touch-action: manipulation; }
        /* Safe area for notched phones */
        .safe-top    { padding-top: env(safe-area-inset-top); }
        .safe-bottom { padding-bottom: env(safe-area-inset-bottom); }
      `}</style>
    </div>
  );
}
