import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  Circle, 
  Activity, 
  BookOpen, 
  Brain, 
  Utensils, 
  Briefcase, 
  Users, 
  ChevronRight, 
  ChevronLeft,
  Flame,
  Star,
  LayoutDashboard,
  Heart,
  DollarSign,
  Book,
  Moon,
  Globe,
  Music
} from 'lucide-react';

// --- SISTEMA DE GENERACIÓN DE DATOS ---

// 1. Temas de Lectura (Ciclo)
const READING_THEMES = [
  {
    title: "Biological Foundation: Anatomy",
    task: "Study the anatomy of the Pineal Gland. Focus on its location.",
    url: "https://www.wisdomlib.org/christianity/concept/pineal-gland"
  },
  {
    title: "Biblical Connection: The Single Eye",
    task: "Read Luke 11:34 deeply. Compare different translations.",
    url: "https://s3images.coroflot.com/user_files/individual_files/original_pdf_221275_gscf0q4s_jznxwic_a8qtbt2x.pdf"
  },
  {
    title: "The Golden Chord Connection",
    task: "Read about the link between Pituitary and Pineal glands.",
    url: "https://kundalinistudio.com.au/emotional-balance/pituitary-and-pineal-gland-secretions-and-how-they-benefit-you-massively/"
  },
  {
    title: "Old Testament: Peniel",
    task: "Read Genesis 32:30. Why did Jacob name it 'Face of God'?",
    url: "https://www.biblegateway.com/passage/?search=Genesis%2032%3A30&version=KJV"
  },
  {
    title: "Fasting & Clarity",
    task: "Read about how fasting reduces sensory noise.",
    url: "https://www.baps.org/EnlighteningEssays/2018/The-Science-and-Spirituality-of-Fasting-(Part-1)-14048.aspx"
  },
  {
    title: "Historical Mysticism",
    task: "Research 'Descartes and the Seat of the Soul'.",
    url: "https://plato.stanford.edu/entries/pineal-gland/"
  },
  {
    title: "Modern Synthesis",
    task: "Reflect: How does your mood change after 20 hours of fasting?",
    url: ""
  }
];

// 2. Plan Bíblico de 40 Días
const BIBLE_PLAN = [
  "Genesis 1: Creation & Order - Reflect on bringing order to your own chaos.",
  "Genesis 32:22-32: Jacob wrestles with God at Peniel. The transformation of identity.",
  "Exodus 3:1-14: The Burning Bush. Recognizing the holy ground you stand on.",
  "Joshua 1:1-9: 'Be strong and courageous'. A command for conquering new territory.",
  "Psalm 1: The discipline of the righteous vs. the chaff.",
  "Psalm 23: The Valley of the Shadow of Death. Finding fearlessness.",
  "Psalm 51: David's prayer of repentance. 'Create in me a clean heart'.",
  "Psalm 139: 'Fearfully and wonderfully made'. Acknowledging your design.",
  "Proverbs 3:1-12: Trusting the Lord with all your heart, not your own understanding.",
  "Proverbs 4:20-27: Guard your heart, for everything you do flows from it.",
  "Isaiah 40:28-31: Those who wait on the Lord shall renew their strength.",
  "Isaiah 43:18-19: 'Forget the former things... I am doing a new thing'.",
  "Isaiah 58: Fasting that pleases God. Breaking the chains of injustice.",
  "Jeremiah 29:11-14: Plans to prosper you and not to harm you.",
  "Lamentations 3:22-24: His mercies are new every morning.",
  "Ezekiel 36:26-27: A new heart and a new spirit. Removing the heart of stone.",
  "Daniel 1:8-17: Daniel's fast. Refusing to defile oneself and gaining wisdom.",
  "Matthew 4:1-11: Jesus in the wilderness. Overcoming temptation through the Word.",
  "Matthew 5:1-16: The Beatitudes. The character of the Kingdom man.",
  "Matthew 6:5-18: Secret prayer and fasting. The Father who sees in secret.",
  "Matthew 6:19-34: Do not worry. Seek first the Kingdom.",
  "Matthew 7:24-27: Building your house (project) on the rock, not sand.",
  "Luke 11:33-36: The Lamp of the Body. When your eye is single, your body is full of light.",
  "John 1:1-14: The Word became flesh. The light that shines in darkness.",
  "John 3:1-8: You must be born again. The Spirit blows where it wishes.",
  "John 8:31-36: 'The truth will set you free'.",
  "John 15:1-8: The Vine and the Branches. Pruning for fruitfulness.",
  "Romans 8:1-17: Life in the Spirit vs. Life in the Flesh.",
  "Romans 12:1-2: Do not be conformed, but be transformed by the renewing of your mind.",
  "1 Corinthians 6:19-20: Your body is a temple. Glorify God in your body.",
  "1 Corinthians 9:24-27: Run to win. Striking the body to make it a slave.",
  "2 Corinthians 4:16-18: Though outwardly wasting away, inwardly being renewed day by day.",
  "2 Corinthians 5:17: If anyone is in Christ, the new creation has come.",
  "2 Corinthians 10:3-5: Taking every thought captive to make it obedient.",
  "Galatians 5:16-26: Fruit of the Spirit vs. Works of the Flesh.",
  "Ephesians 4:22-24: Put off your old self and put on the new self.",
  "Ephesians 6:10-18: The Armor of God. Standing firm against schemes.",
  "Philippians 4:4-13: I can do all things through Christ who strengthens me.",
  "Colossians 3:1-17: Set your minds on things above, not on earthly things.",
  "James 1:2-12: Consider it pure joy when you face trials. Perseverance finishes its work."
];

// 3. Actividades Padre e Hijo
const SON_ACTIVE = [
  { title: "The Lava Obstacle Course", desc: "Scatter pillows on the grass as 'safe zones'. The grass is lava. He must jump from pillow to pillow. Time him, then challenge him to beat his record to build focus." },
  { title: "Shadow Tag Challenge", desc: "Go out when the sun is bright. Instead of tagging his body, you must step on his shadow's head. Explain how the shadow moves with him. Great for agility." },
  { title: "Animal Locomotion", desc: "Call out animals: 'Bear!' (crawl on all fours), 'Crab!' (walk backwards on hands/feet), 'Frog!' (deep squats). Do it with him across the yard." },
  { title: "Red Light, Green Light 2.0", desc: "Play standard Red Light/Green Light, but add 'Yellow Light' (Slow Motion) and 'Purple Light' (Dance). This tests his impulse control and listening." },
  { title: "Precision Ball Rolling", desc: "Sit 5 feet apart with legs open like a goal. Roll the ball. If he scores, move back 1 foot. See how far you can get. Teaches patience and motor control." },
  { title: "The Giant & The Mouse", desc: "Alternate marching: 'Giant!' (stomp loud and high knees) vs 'Mouse!' (tiptoe silently). Switch rapidly to train his auditory processing." },
  { title: "Bucket Water Relay", desc: "Two buckets: one full, one empty. He must transfer water using a small plastic cup or sponge. It builds determination and fine motor stability." }
];

const SON_ANALYTIC = [
  { title: "The Great Bug Census", desc: "Take a notebook. Find 3 *different* bugs. Don't just look—count their legs and ask him: 'How does this one move differently from that one?'" },
  { title: "Sink or Float Laboratory", desc: "Fill a bucket. Gather 5 items (leaf, stone, twig, plastic toy, flower). Ask him to GUESS 'sink' or 'float' before dropping each one. Test his hypothesis." },
  { title: "Texture Scavenger Hunt", desc: "Give him a mission: Find something Rough, something Smooth, something Soft, and something Hard. He must bring the items to you and explain why they fit." },
  { title: "Nature Color Sorting", desc: "Collect 20 random items (leaves, rocks, flowers). Draw two circles in the dirt. Ask him to sort them by color (e.g., Green vs Brown) or size (Big vs Small)." },
  { title: "Shape Detective", desc: "Walk around the patio. 'I spy a circle.' (Plant pot). 'I spy a square.' (Paver). Have him touch the edges to feel the geometry." },
  { title: "Cloud Shape Stories", desc: "Lie on backs. Find a cloud. Ask: 'What does that look like?' Then find another. Ask: 'How would the first shape talk to the second shape?'" },
  { title: "Blind Sound Safari", desc: "Have him close his eyes tight. Sit silently for 60 seconds. Ask him to identify 3 distant sounds (Car? Bird? Wind?). Trains deep focus." }
];

const SON_CREATIVE = [
  { title: "Collaborative Storytelling", desc: "Start a story: 'Once there was a little ant who wanted to fly...' Stop. Let him add the next sentence. Go back and forth. No wrong answers." },
  { title: "Nature Face Art", desc: "Find a clear patch of dirt. Use rocks for eyes, a stick for a mouth, and grass for hair. Create a 'Nature Monster' face together." },
  { title: "The Stick Adventure", desc: "Find a good stick. Ask him: 'This isn't a stick. What is it?' (A wand? A sword? A microphone?). Act out a scene using the stick as that prop." },
  { title: "Pet Rock Painting", desc: "Find a smooth rock. Use chalk or washable paint. Turn the rock into a 'pet' with a name and a superpower. Ask him what the rock eats." },
  { title: "Shadow Puppets", desc: "Use the sunlight against a wall or the ground. Make a bird with hands. Ask him to make a 'scary wolf'. Create a dialogue between the shadows." },
  { title: "Ant Fortress Construction", desc: "Find an anthill or just a patch of dirt. Build a 'wall' around it using small twigs and pebbles to 'protect' the city. Discuss defense." },
  { title: "Leaf Boat Regatta", desc: "Find a large leaf. Pierce it with a small twig to make a 'sail'. Float it in a bucket or puddle. Blow on it to race it across the water." }
];

// Helper to generate the 40-day data structure
const generateDailyPlan = () => {
  const plan = {};
  for (let i = 1; i <= 40; i++) {
    // Cycle through readings
    const readingIdx = (i - 1) % READING_THEMES.length;
    
    // Cycle through activities (with offset to create variety)
    const activeIdx = (i - 1) % SON_ACTIVE.length;
    const analyticIdx = (i - 1) % SON_ANALYTIC.length;
    const creativeIdx = (i - 1) % SON_CREATIVE.length;
    
    // Bible plan is linear 1-40
    const bibleIdx = (i - 1) % BIBLE_PLAN.length;

    plan[i] = {
      reading: READING_THEMES[readingIdx],
      bibleTask: BIBLE_PLAN[bibleIdx],
      activities: [
        { type: "Active (Body)", data: SON_ACTIVE[activeIdx], icon: Activity },
        { type: "Analytic (Mind)", data: SON_ANALYTIC[analyticIdx], icon: Brain },
        { type: "Creative (Soul)", data: SON_CREATIVE[creativeIdx], icon: Star }
      ]
    };
  }
  return plan;
};

const DAILY_CONTENT = generateDailyPlan();

// --- COMPONENTS ---

const Header = ({ progress }) => (
  <div className="bg-slate-900 text-white p-6 shadow-lg border-b-4 border-amber-600">
    <div className="max-w-4xl mx-auto flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold tracking-wider text-amber-500 uppercase">Renovis Protocol</h1>
        <p className="text-slate-400 text-sm mt-1">40 Days to Renewal</p>
      </div>
      <div className="text-right">
        <div className="text-3xl font-bold">{progress}%</div>
        <div className="text-xs text-slate-400 uppercase tracking-widest">Complete</div>
      </div>
    </div>
  </div>
);

const TabButton = ({ active, label, onClick, icon: Icon }) => (
  <button
    onClick={onClick}
    className={`flex items-center justify-center gap-2 py-4 px-2 flex-1 transition-colors text-sm md:text-base ${
      active 
        ? 'bg-slate-800 text-amber-500 border-b-2 border-amber-500' 
        : 'bg-slate-900 text-slate-400 hover:text-slate-200'
    }`}
  >
    <Icon size={18} />
    <span className="font-medium tracking-wide">{label}</span>
  </button>
);

const HabitItem = ({ label, subLabel, icon: Icon, completed, onToggle, link }) => (
  <div 
    onClick={onToggle}
    className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition-all border ${
      completed 
        ? 'bg-slate-800 border-amber-600/50 shadow-[0_0_10px_rgba(217,119,6,0.2)]' 
        : 'bg-slate-800/50 border-slate-700 hover:bg-slate-800'
    }`}
  >
    <div className="flex items-center gap-4 flex-1">
      <div className={`p-2 rounded-full flex-shrink-0 ${completed ? 'bg-amber-600 text-white' : 'bg-slate-700 text-slate-400'}`}>
        <Icon size={20} />
      </div>
      <div className="flex-1 pr-2">
        <h3 className={`font-medium ${completed ? 'text-white' : 'text-slate-300'}`}>{label}</h3>
        {subLabel && <p className={`text-sm mt-1 leading-relaxed ${completed ? 'text-slate-400' : 'text-slate-500'}`}>{subLabel}</p>}
        {link && link.length > 0 && (
          <a 
            href={link} 
            target="_blank" 
            rel="noreferrer" 
            onClick={(e) => e.stopPropagation()}
            className="text-xs text-amber-500 underline mt-2 inline-block hover:text-amber-400"
          >
            Open Resource
          </a>
        )}
      </div>
    </div>
    {completed ? <CheckCircle className="text-amber-500 flex-shrink-0" /> : <Circle className="text-slate-600 flex-shrink-0" />}
  </div>
);

const DashboardCard = ({ title, value, total, colorClass }) => (
  <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
    <h3 className="text-slate-400 text-xs uppercase tracking-widest mb-2">{title}</h3>
    <div className="flex items-end gap-2">
      <span className={`text-2xl font-bold ${colorClass}`}>{value}</span>
      <span className="text-slate-500 text-sm mb-1">/ {total}</span>
    </div>
    <div className="w-full bg-slate-900 h-1.5 mt-3 rounded-full overflow-hidden">
      <div 
        className={`h-full ${colorClass.replace('text-', 'bg-')}`} 
        style={{ width: `${Math.min(100, (value/total)*100)}%` }}
      ></div>
    </div>
  </div>
);

// --- MAIN APP ---

export default function RenovisApp() {
  const TOTAL_DAYS = 40;
  
  // Initialize state from local storage or default
  const [activeTab, setActiveTab] = useState('daily');
  const [currentDay, setCurrentDay] = useState(1);
  const [trackerData, setTrackerData] = useState(() => {
    // V6: Updated schema with Accordion
    const saved = localStorage.getItem('renovisDataV6'); 
    if (saved) return JSON.parse(saved);
    
    // Create 40 days of empty data
    const initialData = {};
    for (let i = 1; i <= TOTAL_DAYS; i++) {
      initialData[i] = {
        fasting: false,
        workout: false,
        pituitaryReading: false,
        bible: false,
        meditation: false,
        bookReading: false,
        financeReading: false,
        wifeActivity: false,
        renovis: false, 
        renovisTask: '',
        onlineProfile: false, 
        onlineProfileTask: '',
        accordion: false, // NEW
        sonActivity1: false,
        sonActivity2: false,
        sonActivity3: false
      };
    }
    return initialData;
  });

  // Save to local storage whenever data changes
  useEffect(() => {
    localStorage.setItem('renovisDataV6', JSON.stringify(trackerData));
  }, [trackerData]);

  // Calculate stats
  const getStats = () => {
    let completed = 0;
    const itemsPerDay = 14; // 14 items daily now (added accordion)
    const totalPossible = TOTAL_DAYS * itemsPerDay;
    
    // Category breakdowns
    let stats = {
      spirit: 0, // Fasting, Bible, Pituitary, Meditation
      mind: 0,   // Book, Finance, Renoviz, Online Profile
      body: 0,   // Workout
      heart: 0,  // Wife, Accordion, Son(3)
    };

    Object.values(trackerData).forEach(day => {
      // Global
      if (day.fasting) completed++;
      if (day.workout) completed++;
      if (day.pituitaryReading) completed++;
      if (day.bible) completed++;
      if (day.meditation) completed++;
      if (day.bookReading) completed++;
      if (day.financeReading) completed++;
      if (day.wifeActivity) completed++;
      if (day.renovis) completed++;
      if (day.onlineProfile) completed++;
      if (day.accordion) completed++; // NEW
      if (day.sonActivity1) completed++;
      if (day.sonActivity2) completed++;
      if (day.sonActivity3) completed++;

      // Categories
      if (day.fasting) stats.spirit++;
      if (day.bible) stats.spirit++;
      if (day.pituitaryReading) stats.spirit++;
      if (day.meditation) stats.spirit++;
      
      if (day.bookReading) stats.mind++;
      if (day.financeReading) stats.mind++;
      if (day.renovis) stats.mind++;
      if (day.onlineProfile) stats.mind++;
      
      if (day.workout) stats.body++;
      
      if (day.wifeActivity) stats.heart++;
      if (day.accordion) stats.heart++; // NEW
      if (day.sonActivity1) stats.heart++;
      if (day.sonActivity2) stats.heart++;
      if (day.sonActivity3) stats.heart++;
    });

    return {
      totalPercent: Math.round((completed / totalPossible) * 100),
      stats
    };
  };

  const toggleHabit = (habit) => {
    setTrackerData(prev => ({
      ...prev,
      [currentDay]: {
        ...prev[currentDay],
        [habit]: !prev[currentDay][habit]
      }
    }));
  };

  const updateRenovisTask = (text) => {
    setTrackerData(prev => ({
      ...prev,
      [currentDay]: {
        ...prev[currentDay],
        renovisTask: text
      }
    }));
  };

  const updateOnlineProfileTask = (text) => {
    setTrackerData(prev => ({
      ...prev,
      [currentDay]: {
        ...prev[currentDay],
        onlineProfileTask: text
      }
    }));
  };

  const todayContent = DAILY_CONTENT[currentDay];
  const stats = getStats();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-amber-600/30">
      <Header progress={stats.totalPercent} />
      
      {/* Tab Navigation */}
      <div className="max-w-4xl mx-auto flex border-b border-slate-800 sticky top-0 bg-slate-950 z-10">
        <TabButton active={activeTab === 'daily'} label="Daily Tracker" onClick={() => setActiveTab('daily')} icon={Activity} />
        <TabButton active={activeTab === 'dashboard'} label="Dashboard" onClick={() => setActiveTab('dashboard')} icon={LayoutDashboard} />
      </div>

      <main className="max-w-4xl mx-auto p-4 pb-20">
        
        {/* --- DAILY TRACKER VIEW --- */}
        {activeTab === 'daily' && (
          <div className="space-y-6">
            
            {/* Day Selector */}
            <div className="flex items-center justify-between bg-slate-900 p-4 rounded-xl border border-slate-800">
              <button 
                onClick={() => setCurrentDay(d => Math.max(1, d - 1))}
                className="p-2 hover:bg-slate-800 rounded-full transition-colors disabled:opacity-30"
                disabled={currentDay === 1}
              >
                <ChevronLeft />
              </button>
              <div className="text-center">
                <h2 className="text-2xl font-bold text-white">Day {currentDay}</h2>
                <p className="text-slate-500 text-sm">of {TOTAL_DAYS} Days</p>
              </div>
              <button 
                onClick={() => setCurrentDay(d => Math.min(TOTAL_DAYS, d + 1))}
                className="p-2 hover:bg-slate-800 rounded-full transition-colors disabled:opacity-30"
                disabled={currentDay === TOTAL_DAYS}
              >
                <ChevronRight />
              </button>
            </div>

            <div className="grid gap-3">
              {/* SECTION 1: SELF & SPIRIT */}
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-2 mb-1">Self, Spirit & Mind</div>
              
              <HabitItem 
                label="OMAD Fasting" 
                subLabel="One Meal A Day. Water only."
                icon={Utensils} 
                completed={trackerData[currentDay].fasting} 
                onToggle={() => toggleHabit('fasting')} 
              />
              
              <HabitItem 
                label="30 Min Workout" 
                subLabel="HIIT / Bodyweight"
                icon={Flame} 
                completed={trackerData[currentDay].workout} 
                onToggle={() => toggleHabit('workout')} 
              />

              <HabitItem 
                label="Pituitary Study" 
                subLabel={todayContent.reading.title}
                link={todayContent.reading.url}
                icon={Brain} 
                completed={trackerData[currentDay].pituitaryReading} 
                onToggle={() => toggleHabit('pituitaryReading')} 
              />

              <HabitItem 
                label="Bible Reading" 
                subLabel={todayContent.bibleTask}
                icon={BookOpen} 
                completed={trackerData[currentDay].bible} 
                onToggle={() => toggleHabit('bible')} 
              />

              <HabitItem 
                label="30 Min Meditation" 
                subLabel="Silence. Focus on breath & internal connection."
                icon={Moon} 
                completed={trackerData[currentDay].meditation} 
                onToggle={() => toggleHabit('meditation')} 
              />

              <HabitItem 
                label="Book Reading" 
                subLabel="30 Min. Goal: 1 Book in 40 Days."
                icon={Book} 
                completed={trackerData[currentDay].bookReading} 
                onToggle={() => toggleHabit('bookReading')} 
              />

              <HabitItem 
                label="Finance Study" 
                subLabel="30 Min. Read links on self-finance care."
                icon={DollarSign} 
                completed={trackerData[currentDay].financeReading} 
                onToggle={() => toggleHabit('financeReading')} 
              />

              {/* SECTION 2: PROFESSIONAL CAREER */}
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-6 mb-1">Professional Career</div>
              
              {/* Renoviz Goal Block */}
              <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                <div 
                   onClick={() => toggleHabit('renovis')}
                   className="flex items-center justify-between mb-3 cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-full ${trackerData[currentDay].renovis ? 'bg-amber-600 text-white' : 'bg-slate-700 text-slate-400'}`}>
                      <Briefcase size={20} />
                    </div>
                    <h3 className={`font-medium ${trackerData[currentDay].renovis ? 'text-white' : 'text-slate-300'}`}>Renoviz Goal</h3>
                  </div>
                  {trackerData[currentDay].renovis ? <CheckCircle className="text-amber-500" /> : <Circle className="text-slate-600" />}
                </div>
                <input 
                  type="text" 
                  placeholder="Today's Renoviz deliverable..."
                  value={trackerData[currentDay].renovisTask}
                  onChange={(e) => updateRenovisTask(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              {/* Build Online Profile Block */}
              <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 mt-3">
                <div 
                   onClick={() => toggleHabit('onlineProfile')}
                   className="flex items-center justify-between mb-3 cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-full ${trackerData[currentDay].onlineProfile ? 'bg-amber-600 text-white' : 'bg-slate-700 text-slate-400'}`}>
                      <Globe size={20} />
                    </div>
                    <h3 className={`font-medium ${trackerData[currentDay].onlineProfile ? 'text-white' : 'text-slate-300'}`}>Build Online Profile</h3>
                  </div>
                  {trackerData[currentDay].onlineProfile ? <CheckCircle className="text-amber-500" /> : <Circle className="text-slate-600" />}
                </div>
                <input 
                  type="text" 
                  placeholder="What did you build/post today?"
                  value={trackerData[currentDay].onlineProfileTask}
                  onChange={(e) => updateOnlineProfileTask(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              {/* SECTION 3: FAMILY */}
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-6 mb-1">Family & Heart</div>
              
              <HabitItem 
                label="Connection with Wife" 
                subLabel="Activity at home. Quality time."
                icon={Heart} 
                completed={trackerData[currentDay].wifeActivity} 
                onToggle={() => toggleHabit('wifeActivity')} 
              />

              <HabitItem 
                label="Accordion Practice" 
                subLabel="1 Hour. Play with feeling."
                icon={Music} 
                completed={trackerData[currentDay].accordion} 
                onToggle={() => toggleHabit('accordion')} 
              />

              {todayContent.activities.map((act, idx) => (
                <HabitItem 
                  key={idx}
                  label={`${act.data.title} (${act.type})`}
                  subLabel={act.data.desc}
                  icon={act.icon}
                  completed={trackerData[currentDay][`sonActivity${idx + 1}`]} 
                  onToggle={() => toggleHabit(`sonActivity${idx + 1}`)} 
                />
              ))}

            </div>
          </div>
        )}

        {/* --- DASHBOARD VIEW --- */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            <section className="text-center py-6">
              <h2 className="text-2xl font-bold text-white mb-2">Renovis Analytics</h2>
              <p className="text-slate-400">Your path to transformation.</p>
            </section>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <DashboardCard 
                title="Spirit (Bible/Med/Fast)" 
                value={stats.stats.spirit} 
                total={TOTAL_DAYS * 4} 
                colorClass="text-blue-500" 
              />
              <DashboardCard 
                title="Mind (Work/Study)" 
                value={stats.stats.mind} 
                total={TOTAL_DAYS * 4} 
                colorClass="text-amber-500" 
              />
              <DashboardCard 
                title="Body (Workout)" 
                value={stats.stats.body} 
                total={TOTAL_DAYS} 
                colorClass="text-red-500" 
              />
              <DashboardCard 
                title="Heart (Family/Music)" 
                value={stats.stats.heart} 
                total={TOTAL_DAYS * 5} 
                colorClass="text-pink-500" 
              />
            </div>

            <section className="bg-slate-900 p-6 rounded-lg border border-slate-800">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">40-Day Journey</h3>
              <div className="grid grid-cols-8 md:grid-cols-10 gap-2">
                {Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1).map(day => {
                  const dayData = trackerData[day];
                  // Calculate completion for this specific day
                  let checks = 0;
                  if (dayData.fasting) checks++;
                  if (dayData.workout) checks++;
                  if (dayData.pituitaryReading) checks++;
                  if (dayData.bible) checks++;
                  if (dayData.meditation) checks++;
                  if (dayData.bookReading) checks++;
                  if (dayData.financeReading) checks++;
                  if (dayData.wifeActivity) checks++;
                  if (dayData.renovis) checks++;
                  if (dayData.onlineProfile) checks++;
                  if (dayData.accordion) checks++; // NEW
                  if (dayData.sonActivity1) checks++;
                  if (dayData.sonActivity2) checks++;
                  if (dayData.sonActivity3) checks++;
                  
                  const isComplete = checks === 14; 
                  const isStarted = checks > 0;

                  return (
                    <div 
                      key={day}
                      onClick={() => { setCurrentDay(day); setActiveTab('daily'); }}
                      className={`
                        aspect-square rounded flex items-center justify-center text-xs font-bold cursor-pointer transition-all
                        ${isComplete 
                          ? 'bg-amber-600 text-white' 
                          : isStarted 
                            ? 'bg-slate-700 text-slate-300 border border-amber-600/30' 
                            : 'bg-slate-800 text-slate-600'}
                      `}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
              <div className="flex gap-4 mt-4 text-xs text-slate-500 justify-center">
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-amber-600 rounded"></div> Complete</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-slate-700 border border-amber-600/30 rounded"></div> In Progress</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-slate-800 rounded"></div> Pending</div>
              </div>
            </section>

          </div>
        )}

      </main>
    </div>
  );
}