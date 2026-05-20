require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./modles/User");
const Post = require("./modles/Post");

const MONGO_URI = process.env.MONGO_URI;

const users = [
  {
    username: "alex_writer",
    email: "alex@example.com",
    password: "password123",
    bio: "Tech enthusiast and software engineer. I write about code, life, and everything in between.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex",
  },
  {
    username: "sara_travels",
    email: "sara@example.com",
    password: "password123",
    bio: "Wanderlust soul. Exploring the world one city at a time. Travel blogger & photographer.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sara",
  },
  {
    username: "chef_marco",
    email: "marco@example.com",
    password: "password123",
    bio: "Professional chef with 15 years experience. Sharing recipes and culinary secrets.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=marco",
  },
  {
    username: "lena_lifestyle",
    email: "lena@example.com",
    password: "password123",
    bio: "Wellness coach & lifestyle blogger. Helping you live your best life every day.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=lena",
  },
  {
    username: "dev_james",
    email: "james@example.com",
    password: "password123",
    bio: "Full-stack developer. Open source contributor. Coffee addict.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=james",
  },
  {
    username: "mia_photo",
    email: "mia@example.com",
    password: "password123",
    bio: "Freelance photographer and visual storyteller. Capturing moments that matter.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mia",
  },
];

const getPosts = (userMap) => [
  {
    title: "The Future of Artificial Intelligence in Everyday Life",
    content: `Artificial intelligence is no longer a concept confined to science fiction. It's here, reshaping how we live, work, and interact with the world around us.\n\nFrom the moment we wake up and check our smartphones to when we ask a voice assistant to set a reminder, AI is quietly powering the technology we rely on daily. Recommendation engines on streaming platforms, fraud detection in banking, and even the autocomplete on your keyboard — all of these are driven by machine learning algorithms.\n\nBut the most exciting developments are yet to come. In healthcare, AI models are already outperforming doctors in detecting certain cancers from medical images. In transportation, autonomous vehicles are accumulating millions of real-world miles. In education, personalized AI tutors are adapting to each student's learning style in real time.\n\nThe key challenge isn't technical capability — it's thoughtful integration. How do we ensure these systems are fair, transparent, and accountable? How do we preserve jobs while embracing automation? These are the questions our generation must answer.\n\nThe future belongs to those who understand and collaborate with AI, not those who fear it. Start learning today — the tools are more accessible than ever.`,
    author: userMap["alex_writer"],
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    tags: ["AI", "Technology", "Future", "Machine Learning"],
    category: "Technology",
    likes: [],
    likesCount: 142,
    commentsCount: 23,
    views: 1840,
  },
  {
    title: "10 Hidden Gems in Southeast Asia You Must Visit",
    content: `Southeast Asia is one of the most diverse and breathtaking regions on Earth. While Bali, Bangkok, and Angkor Wat rightfully draw millions of visitors, there's a whole world of hidden gems waiting to be discovered just off the beaten path.\n\n**1. Kampot, Cambodia** — A sleepy riverside town with French colonial architecture, pepper farms, and the best sunsets you'll ever witness.\n\n**2. Phong Nha, Vietnam** — Home to the world's largest cave systems, including Hang Son Doong, this region is raw, dramatic, and utterly humbling.\n\n**3. Hsipaw, Myanmar** — Trek through hill-tribe villages and rolling tea plantations in one of Southeast Asia's most unspoiled landscapes.\n\n**4. Koh Rong Samloem, Cambodia** — White sand, turquoise water, bioluminescent plankton at night — and almost no crowds.\n\n**5. Flores, Indonesia** — The gateway to Komodo Island and pink-sand beaches, Flores is a treasure trove of volcanic lakes and traditional weaving villages.\n\nTravel isn't just about checking boxes. It's about slowing down, connecting with people, and letting a place change you. These destinations will do exactly that.`,
    author: userMap["sara_travels"],
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    tags: ["Travel", "Southeast Asia", "Adventure", "Hidden Gems"],
    category: "Travel",
    likes: [],
    likesCount: 289,
    commentsCount: 41,
    views: 3200,
  },
  {
    title: "Authentic Italian Pasta from Scratch: A Chef's Guide",
    content: `There is a profound difference between pasta made by a machine and pasta made by hand. Once you've tasted the real thing, it's very hard to go back.\n\nHere's my go-to recipe for fresh egg pasta that serves 4:\n\n**Ingredients:**\n- 300g "00" flour (plus extra for dusting)\n- 3 large eggs (room temperature)\n- 1 teaspoon olive oil\n- A pinch of fine sea salt\n\n**Method:**\n\nMound the flour on a clean wooden surface and make a well in the centre. Crack the eggs into the well, add the oil and salt. Using a fork, gradually beat the eggs, slowly incorporating flour from the inner walls of the well. Once a shaggy dough forms, switch to using your hands. Knead for 10 full minutes until the dough is smooth, elastic, and silky. Wrap in cling film and rest for 30 minutes at room temperature.\n\nDivide and roll thin on a lightly floured surface. Cut into your desired shape — tagliatelle, pappardelle, or lasagne sheets.\n\nCook in vigorously boiling, well-salted water for just 2-3 minutes. Fresh pasta cooks fast!\n\nThe difference in flavour and texture is incomparable. Cooking is an act of love — and fresh pasta is the proof.`,
    author: userMap["chef_marco"],
    image: "https://images.unsplash.com/photo-1551183053-bf91798d792f?w=800&q=80",
    tags: ["Food", "Italian", "Pasta", "Recipe", "Cooking"],
    category: "Food",
    likes: [],
    likesCount: 198,
    commentsCount: 35,
    views: 2750,
  },
  {
    title: "How I Built a Morning Routine That Changed My Life",
    content: `Two years ago, I was waking up at 9 AM, scrolling through my phone for 45 minutes, and starting every day already behind. I was stressed, unproductive, and constantly tired.\n\nThen I made one small change. I woke up 30 minutes earlier. Just 30 minutes.\n\nThat tiny shift started a chain reaction that transformed how I feel every single day. Here's what my morning now looks like:\n\n**5:30 AM — Wake up** (no snooze, ever)\n**5:35 AM — Hydrate** (500ml water before anything else)\n**5:45 AM — Move** (30-minute walk, yoga, or light run)\n**6:15 AM — Journal** (3 things I'm grateful for + 1 intention for the day)\n**6:30 AM — Focused work block** (my most important task before email or social media)\n**8:00 AM — Breakfast** (whole foods, no screens)\n\nThe secret isn't the specific activities — it's protecting the first hours of your day from the chaos of the world. Those quiet morning hours are yours. Guard them fiercely.\n\nStart with just 15 extra minutes tomorrow morning. See how it feels. Your future self will thank you.`,
    author: userMap["lena_lifestyle"],
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    tags: ["Lifestyle", "Productivity", "Morning Routine", "Wellness"],
    category: "Lifestyle",
    likes: [],
    likesCount: 412,
    commentsCount: 67,
    views: 5100,
  },
  {
    title: "React 19: What's New and Why It Matters",
    content: `React 19 is here, and it brings some of the most significant changes to the library in years. If you've been building with React for a while, you're going to love what's coming.\n\n**Actions API**\nThe new Actions API standardises how you handle async operations inside forms. Instead of juggling useEffect and useState for loading/error states, you can now use the useActionState hook to handle everything declaratively.\n\n**use() Hook**\nThe new use() hook lets you read the value of a Promise or Context directly inside your component. This changes how we think about data fetching — no more wrapping everything in Suspense manually.\n\n**Server Components Stable**\nServer Components are now stable and production-ready. They let you render components on the server, significantly reducing JavaScript bundle size and improving initial load performance.\n\n**Document Metadata**\nYou can now render <title>, <meta>, and <link> tags directly inside your components. React will automatically hoist them to the <head>. No more react-helmet needed.\n\n**Improved Hydration Errors**\nHydration errors now show you exactly where the mismatch happened, with diffs. This alone saves hours of debugging.\n\nReact 19 is a major step towards a simpler, more powerful developer experience. Start experimenting with it today.`,
    author: userMap["dev_james"],
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    tags: ["React", "JavaScript", "Web Dev", "Frontend"],
    category: "Technology",
    likes: [],
    likesCount: 334,
    commentsCount: 52,
    views: 4200,
  },
  {
    title: "The Art of Street Photography: Finding Stories in Chaos",
    content: `Street photography is the most honest art form I know. You can't direct it, you can't stage it, and you can't take it back. It happens in a fraction of a second, and your only job is to be ready.\n\nI've been shooting streets for 8 years — from the backstreets of Havana to the neon-soaked alleys of Tokyo — and here's what I've learned:\n\n**Get close.** Robert Capa said "If your photos aren't good enough, you're not close enough." He was right. Get uncomfortable. Fill the frame.\n\n**Wait for the light.** The golden hour isn't just for landscape photographers. The soft, warm light of early morning or late afternoon makes ordinary street scenes extraordinary.\n\n**Shoot in aperture priority.** Set your aperture to f/8 for maximum sharpness and let the camera handle the rest. In bright conditions, ISO 400 gives you fast enough shutter speeds to freeze motion.\n\n**Embrace rejection.** Not every frame will be great. Shoot 500 images and find your 5. That's the ratio. Accept it.\n\n**Tell a story.** The best street photos aren't just technically correct — they make you feel something. A fleeting smile, a shared glance, a solitary figure in a crowd. Look for the human story in every frame.\n\nGo outside. Shoot. The streets are waiting.`,
    author: userMap["mia_photo"],
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80",
    tags: ["Photography", "Street", "Art", "Travel"],
    category: "Lifestyle",
    likes: [],
    likesCount: 276,
    commentsCount: 39,
    views: 3600,
  },
  {
    title: "Building Your First REST API with Node.js and Express",
    content: `Every web developer eventually needs to build a backend API. Node.js with Express is one of the fastest ways to get from idea to working server, and this guide will walk you through every step.\n\n**Setup**\n\`\`\`bash\nmkdir my-api && cd my-api\nnpm init -y\nnpm install express mongoose dotenv\n\`\`\`\n\n**Your first route:**\n\`\`\`js\nconst express = require('express');\nconst app = express();\n\napp.use(express.json());\n\napp.get('/api/health', (req, res) => {\n  res.json({ status: 'ok' });\n});\n\napp.listen(3000, () => console.log('Server running on port 3000'));\n\`\`\`\n\n**Key principles to follow:**\n- Use proper HTTP status codes (200, 201, 400, 401, 404, 500)\n- Always validate incoming data before processing\n- Use async/await with try/catch for clean error handling\n- Keep your routes thin — put logic in controllers and services\n- Never expose sensitive information in error messages\n\nOnce you have the basics down, add authentication with JWT, validation with Joi or Zod, and rate limiting to protect your endpoints. The patterns you establish early will define the quality of everything built on top.`,
    author: userMap["dev_james"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    tags: ["Node.js", "API", "Backend", "JavaScript", "Express"],
    category: "Technology",
    likes: [],
    likesCount: 201,
    commentsCount: 28,
    views: 2900,
  },
  {
    title: "A Week in Kyoto: Japan's Ancient Soul",
    content: `If there's one city in the world that feels like stepping into a painting, it's Kyoto. While Tokyo pulses with futuristic energy, Kyoto breathes history from every corner — bamboo groves, moss-covered temples, geisha gliding through lantern-lit lanes.\n\n**Day 1 — Arashiyama**\nStart at Tenryu-ji's garden, then walk through the bamboo grove at dawn before the crowds arrive. Rent a bicycle and pedal to the Monkey Park — the view of the city from above is worth every step of the climb.\n\n**Day 2 — Fushimi Inari**\nThe 10,000 torii gates of Fushimi Inari Taisha are one of Japan's most iconic sights. Go early — very early. By 9 AM the lower trails are crowded. Hike to the top and you'll have the mountain largely to yourself.\n\n**Day 3 — Higashiyama**\nWalk the stone-paved Ninenzaka and Sannenzaka lanes lined with traditional craft shops and tea houses. Visit Kiyomizudera temple, perched on a wooden stage over a hillside.\n\n**Day 4 — Nishiki Market & Gion**\nKyoto's "Kitchen" — Nishiki Market — is 400 years old and runs 5 blocks indoors. Sample pickles, grilled skewers, and fresh tofu. In the evening, walk through Gion and if you're lucky, you'll spot a maiko on her way to work.\n\nKyoto is not a city you see. It's a city you feel.`,
    author: userMap["sara_travels"],
    image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&q=80",
    tags: ["Japan", "Kyoto", "Travel", "Culture", "Asia"],
    category: "Travel",
    likes: [],
    likesCount: 358,
    commentsCount: 48,
    views: 4800,
  },
  {
    title: "The Perfect Homemade Sourdough Bread",
    content: `Sourdough baking is part science, part art, and entirely rewarding. There's nothing quite like pulling a perfectly crusted loaf from your oven and hearing that hollow thud when you tap the bottom.\n\n**What you need:**\n- An active sourdough starter (fed 4-12 hours before)\n- 450g bread flour\n- 325g warm water (75°F / 24°C)\n- 9g fine sea salt\n\n**The method:**\n\n1. **Autolyse** — Mix flour and water, rest 30 minutes. This develops gluten without kneading.\n2. **Add starter and salt** — Mix thoroughly using the pinch-and-fold method.\n3. **Bulk fermentation** — 4-6 hours at room temperature. Perform 4 sets of stretch-and-folds in the first 2 hours, one set every 30 minutes.\n4. **Shape** — Gently pre-shape, rest 20 minutes, then final shape. Place seam-side-up in a floured banneton (proofing basket).\n5. **Cold proof** — Refrigerate overnight (8-16 hours). Cold proofing develops flavour and makes scoring easier.\n6. **Bake** — Preheat oven to 250°C/480°F with a Dutch oven inside. Bake covered 20 minutes, then uncovered 25 minutes until deep golden brown.\n\nPatience is the most important ingredient in sourdough. Give the process time and it will reward you generously.`,
    author: userMap["chef_marco"],
    image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=800&q=80",
    tags: ["Baking", "Sourdough", "Recipe", "Food", "Bread"],
    category: "Food",
    likes: [],
    likesCount: 167,
    commentsCount: 31,
    views: 2200,
  },
  {
    title: "Digital Minimalism: How I Reclaimed My Focus",
    content: `I used to check my phone 150 times a day. I tracked the number — it was both shocking and embarrassing. Every notification was a tiny interruption, and collectively they were fragmenting my ability to think deeply about anything.\n\nSo I conducted a 30-day digital detox experiment. Here's what I found:\n\n**Week 1 — Withdrawal**\nI won't sugarcoat it. The first week was uncomfortable. I kept reaching for my phone out of habit, feeling an anxious, restless energy when I wasn't connected. This discomfort taught me something important: I had become dependent on constant stimulation.\n\n**Week 2 — Clarity**\nSomething shifted. I started noticing details I'd been blind to — the quality of light in the afternoon, conversations I was fully present for, ideas that emerged in quiet moments that had previously been filled with scrolling.\n\n**Week 3 & 4 — New Habits**\nI rebuilt my relationship with technology intentionally. I now check email twice a day. Social media has a 30-minute weekly limit. My phone charges in another room at night. Notifications are off for everything except calls.\n\nThe result? My deep work sessions are longer. My sleep is better. My relationships feel richer. And I've finished 4 books in 2 months.\n\nYou don't have to eliminate technology. You just have to be its master, not its servant.`,
    author: userMap["lena_lifestyle"],
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
    tags: ["Lifestyle", "Minimalism", "Productivity", "Mental Health"],
    category: "Lifestyle",
    likes: [],
    likesCount: 523,
    commentsCount: 89,
    views: 6700,
  },
  {
    title: "Golden Hour Photography: Capturing Perfect Light",
    content: `There is a window of time each day — roughly 30 to 60 minutes after sunrise and before sunset — when the world is bathed in the most beautiful light imaginable. Photographers call it the golden hour, and learning to use it will transform your images.\n\n**Why golden hour light is special:**\nWhen the sun is low on the horizon, its light travels through more of the atmosphere, scattering the harsh blue wavelengths and leaving warm, golden tones. The light is also directional and soft, creating long, gentle shadows that give subjects depth and dimension.\n\n**How to shoot golden hour:**\n\n- **Arrive early.** Scout your location beforehand. Being there 20 minutes before the magic light hits means you're not rushing to find your composition.\n- **Expose for the highlights.** Use spot metering on your subject's face or the brightest part of the scene. Let the shadows be dark — it adds drama.\n- **Shoot into the light.** Backlighting creates gorgeous rim light and lens flare that can make an ordinary scene extraordinary.\n- **Use a wide aperture.** f/1.8 to f/2.8 gives you beautiful background bokeh that makes your subject pop against the warm, blurred background.\n- **Shoot in RAW.** Golden hour colours are subtle. RAW files give you far more latitude to bring them out in post.\n\nThe light doesn't wait. Set your alarm.`,
    author: userMap["mia_photo"],
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80",
    tags: ["Photography", "Golden Hour", "Tips", "Landscape"],
    category: "Lifestyle",
    likes: [],
    likesCount: 445,
    commentsCount: 61,
    views: 5500,
  },
  {
    title: "TypeScript Best Practices Every Developer Should Know",
    content: `TypeScript has gone from a controversial choice to an industry standard. But just adding TypeScript to your project doesn't automatically make your code better — you have to use it well. Here are the practices that actually matter.\n\n**1. Use strict mode — always**\nAdd "strict": true to your tsconfig.json from day one. It enables a set of checks that catch the most common bugs. Retrofitting it later is painful.\n\n**2. Prefer type over interface for most things**\nBoth work, but type is more flexible (supports union types, mapped types, conditional types). Use interface only when you need declaration merging.\n\n**3. Avoid any like the plague**\nUsing any defeats the purpose of TypeScript. If you don't know a type, use unknown and narrow it. Use as a last resort, and never use as unknown as Something — that's a type assertion time bomb.\n\n**4. Use discriminated unions**\n\`\`\`ts\ntype Result<T> =\n  | { status: 'success'; data: T }\n  | { status: 'error'; message: string };\n\`\`\`\nThis pattern makes impossible states unrepresentable and exhaustive switch statements trivial.\n\n**5. Leverage utility types**\nPartial<T>, Required<T>, Pick<T, K>, Omit<T, K>, Readonly<T> — these are your friends. Stop writing redundant type definitions that TypeScript can derive for you.\n\nGood TypeScript code reads like documentation. Write types that communicate intent, not just structure.`,
    author: userMap["alex_writer"],
    image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80",
    tags: ["TypeScript", "JavaScript", "Best Practices", "Programming"],
    category: "Technology",
    likes: [],
    likesCount: 387,
    commentsCount: 55,
    views: 4900,
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    await User.deleteMany({});
    await Post.deleteMany({});
    console.log("🗑️  Cleared existing users and posts");

    // Create users - plain-text passwords are passed here because the
    // User model's pre('save') hook automatically hashes them.
    // Do NOT hash manually here or passwords will be double-hashed
    // and login will always return "Invalid credentials".
    const createdUsers = [];
    for (const userData of users) {
      const user = new User({ ...userData });
      await user.save();
      createdUsers.push(user);
      console.log(`👤 Created user: ${user.username}`);
    }

    // Map username -> _id
    const userMap = {};
    createdUsers.forEach((u) => {
      userMap[u.username] = u._id;
    });

    // Create posts
    const postData = getPosts(userMap);
    for (const pd of postData) {
      const post = new Post(pd);
      await post.save();

      // Add post to author's posts array
      await User.findByIdAndUpdate(pd.author, {
        $push: { posts: post._id },
      });
      console.log(`📝 Created post: "${post.title.substring(0, 50)}..."`);
    }

    console.log("\n🎉 Seeding complete!");
    console.log(`   Users created: ${createdUsers.length}`);
    console.log(`   Posts created: ${postData.length}`);
    console.log("\n📋 Login credentials (all share the same password):");
    users.forEach((u) => console.log(`   ${u.email}  →  password123`));
  } catch (err) {
    console.error("❌ Seeding failed:", err.message);
  } finally {
    await mongoose.disconnect();
    console.log("\n🔌 Disconnected from MongoDB");
  }
}

seed();
