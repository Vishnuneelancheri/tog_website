export const processSteps = [
  { n: '01', title: 'Pre-Production', description: "Pre-production is the backbone of any creative project. It's where ideas take shape, budgets get set, schedules are made, and all the important details are planned out before production begins." },
  { n: '02', title: 'Production', description: "Production is where all the planning comes to life. Cameras roll, models step into their roles, and every shot captures the essence of the creative vision. It's the stage where ideas turn into reality, bringing the project one step closer to completion." },
  { n: '03', title: 'Post-Production', description: "Post-production is where raw footage is transformed into a polished final product. Editing, sound design, visual effects, and final adjustments all come together to bring the creative vision to life." }
];

// NOTE: images are no longer hardcoded here. Each item's picture is looked
// up at render time from images.json (see src/hooks/useSiteImages.js) using
// the `n` / title / id below as the key. Edit images.json to change any
// picture on the site without touching this file.
export const videoTypes = [
  { n: '01', title: 'YouTube Videos', description: 'Engaging content that captures audiences and builds communities through creative storytelling and optimized production.' },
  { n: '02', title: 'Documentaries', description: 'We bring real-life stories to life. Our documentaries inform, entertain, and educate on diverse subjects, ensuring your message is captivatingly conveyed.' },
  { n: '03', title: 'Shorts & Reels', description: 'Quick, impactful content designed for maximum engagement on social platforms.' },
  { n: '04', title: 'Mid-Level Ads', description: 'Strategic advertising content that drives conversions and brand awareness.' },
  { n: '05', title: 'Commercials and Advertisements', description: 'High-impact advertising content that drives brand engagement and conversions.' },
  { n: '06', title: 'Music Videos', description: 'Creative visual narratives that bring musical artistry to life with dynamic cinematography and innovative storytelling.' },
  { n: '07', title: 'Corporate Videos', description: 'Professional content that communicates brand values and corporate messaging with sophistication and clarity.' },
  { n: '08', title: 'Event Coverage', description: 'Dynamic event documentation that captures key moments and atmosphere with cinematic quality and emotional depth.' },
  { n: '09', title: 'Training Videos', description: 'Educational content designed to engage and inform audiences effectively through visual learning and clear instruction.' },
  { n: '10', title: 'Animation & Motion Graphics', description: 'Creative animated content that transforms ideas into compelling visual experiences and dynamic storytelling.' },
  { n: '11', title: 'Sports Broadcasting', description: 'High-energy sports content that captures the thrill and excitement of competitive athletics with professional coverage.' },
  { n: '12', title: 'Fashion & Beauty', description: 'Stylish fashion content showcasing the latest trends through artistic cinematography and sophisticated editing.' },
  { n: '13', title: 'Studio Production', description: 'Professional studio environments for controlled lighting and premium production quality with state-of-the-art equipment.' },
  { n: '14', title: 'Film Production', description: 'Complete film production services from pre-production planning to final post-production delivery with cinematic excellence.' },
  { n: '15', title: 'Live Streaming', description: 'Professional live streaming services for events, broadcasts, and real-time audience engagement with seamless delivery.' }
];

export const testimonials = [
  { quote: "Working with this team was an absolute game-changer for our brand. Their creative vision and technical expertise brought our story to life in ways we never imagined possible.", author: "Jessica Martinez", position: "Marketing Director", company: "TechFlow Inc.", project: "Corporate Brand Film" },
  { quote: "The professionalism and attention to detail exceeded all our expectations. Every frame was crafted with purpose, and the final result was nothing short of cinematic perfection.", author: "Michael Thompson", position: "CEO", company: "GreenSpace Solutions", project: "Environmental Documentary" },
  { quote: "From concept to delivery, they handled everything seamlessly. Our product launch video drove incredible engagement and significantly boosted our conversion rates.", author: "Amanda Foster", position: "Brand Manager", company: "StyleCraft Co.", project: "Product Launch Campaign" },
  { quote: "The creative team understood our vision immediately and enhanced it beyond our wildest dreams. The music video they created has over 2 million views and counting!", author: "Carlos Rodriguez", position: "Artist", company: "Independent Musician", project: "Music Video Production" },
  { quote: "Exceptional storytelling combined with stunning visuals. They turned our complex message into a compelling narrative that resonated with our target audience perfectly.", author: "Rachel Kim", position: "Communications Lead", company: "HealthFirst Medical", project: "Healthcare Awareness Campaign" },
  { quote: "The level of creativity and technical innovation they brought to our project was unprecedented. Every detail was meticulously crafted to perfection.", author: "David Wilson", position: "Creative Director", company: "Innovate Labs", project: "Tech Innovation Showcase" }
];

export const teamMembers = [
  { initials: 'AR', name: 'Alex Rivera', role: 'Creative Director', bio: 'Award-winning filmmaker with over 15 years of experience in cinematic storytelling and visual narrative development.' },
  { initials: 'SC', name: 'Sarah Chen', role: 'Lead Producer', bio: 'Expert in managing large-scale productions and bringing creative visions to life with precision and artistic flair.' },
  { initials: 'MJ', name: 'Marcus Johnson', role: 'Director of Photography', bio: 'Master of visual storytelling with a keen eye for capturing compelling narratives through innovative cinematography.' },
  { initials: 'ER', name: 'Emma Rodriguez', role: 'Post-Production Lead', bio: 'Specialist in editing, color grading, and visual effects with expertise in bringing raw footage to life.' },
  { initials: 'DK', name: 'David Kim', role: 'Sound Designer', bio: 'Audio expert crafting immersive soundscapes that enhance emotional connection and narrative impact.' },
  { initials: 'LT', name: 'Lisa Thompson', role: 'Brand Strategist', bio: 'Creative strategist helping brands tell their stories through compelling visual content and marketing campaigns.' }
];

export const services = [
  { title: 'Pre-Production', description: "Pre-production is the backbone of any creative project. It's where ideas take shape, budgets get set, schedules are made, and all the important details are planned out before production begins.", features: ['Concept Development', 'Location Scouting', 'Scriptwriting & Story Development', 'Budgeting and Scheduling', 'Equipment Rental', 'Storyboarding and Shot List'] },
  { title: 'Production', description: 'Our production phase brings your vision to life with professional cinematography, directing, and technical expertise. We handle all aspects of filming to ensure the highest quality results.', features: ['Professional Cinematography', 'Multi-Camera Setups', 'Professional Lighting', 'Audio Recording & Sound Design', 'Live Streaming Services', 'On-Set Direction & Coordination'] },
  { title: 'Post-Production', description: 'Transform raw footage into polished, engaging content with our comprehensive post-production services. From editing to final delivery, we ensure every frame tells your story perfectly.', features: ['Video Editing & Color Correction', 'Motion Graphics & Animation', 'Sound Mixing & Audio Enhancement', 'Visual Effects (VFX)', 'Final Output & Delivery', 'Multiple Format Optimization'] },
  { title: 'Digital Marketing', description: 'Amplify your message with strategic digital marketing campaigns. We create compelling content and implement data-driven strategies to reach your target audience effectively.', features: ['Social Media Strategy & Management', 'Content Marketing Campaigns', 'SEO & Search Marketing', 'Paid Advertising (PPC, Social Ads)', 'Email Marketing Automation', 'Analytics & Performance Tracking'] },
  { title: 'Brand Development', description: 'Build a strong, memorable brand identity that resonates with your audience. From logo design to complete brand guidelines, we craft identities that stand out in the market.', features: ['Logo Design & Brand Identity', 'Brand Strategy & Positioning', 'Visual Identity Systems', 'Brand Guidelines Creation', 'Brand Messaging & Voice', 'Rebranding & Brand Evolution'] },
  { title: 'Web Development', description: 'Create stunning, responsive websites that deliver exceptional user experiences. Our development team builds fast, secure, and scalable web solutions tailored to your needs.', features: ['Custom Website Development', 'E-commerce Solutions', 'Content Management Systems', 'Mobile-Responsive Design', 'SEO Optimization', 'Website Maintenance & Support'] },
  { title: 'Mobile App Development', description: 'Bring your ideas to mobile platforms with custom app development. We create native and cross-platform applications that provide seamless user experiences.', features: ['iOS & Android Native Apps', 'Cross-Platform Development', 'UI/UX Design for Mobile', 'App Store Optimization', 'Push Notifications & Analytics', 'App Maintenance & Updates'] },
  { title: 'Consulting Services', description: 'Get expert guidance for your digital transformation journey. Our consultants help you strategize, optimize processes, and implement solutions that drive business growth.', features: ['Digital Strategy Consulting', 'Technology Assessment', 'Process Optimization', 'Change Management', 'Training & Knowledge Transfer', 'Ongoing Strategic Support'] }
];

export const allProjects = [
  { id: '1', title: 'Behind the Scenes Documentary', category: 'Documentary', description: 'An intimate exploration of the creative process behind major film productions, showcasing the dedication and artistry that goes into every frame.', client: 'Major Film Studio', year: '2024', duration: '45 min' },
  { id: '2', title: 'Cycling Championship Highlights', category: 'Sports', description: 'High-energy highlight reel showcasing the intensity and passion of competitive cycling with dramatic slow-motion sequences.', client: 'Sports Network', year: '2024', duration: '3 min' },
  { id: '3', title: 'Corporate Leadership Summit', category: 'Corporate', description: 'Professional corporate video featuring executive interviews and company vision with cinematic quality.', client: 'Tech Corporation', year: '2024', duration: '12 min' },
  { id: '4', title: 'Indie Artist Music Video', category: 'Music', description: 'Creative music video with stunning visuals and dynamic storytelling, blending music with innovative cinematography.', client: 'Independent Artist', year: '2023', duration: '4 min' },
  { id: '5', title: 'Product Launch Campaign', category: 'Commercial', description: 'High-impact commercial showcasing innovative product features through dynamic visuals and compelling narrative.', client: 'Consumer Brand', year: '2024', duration: '2 min' },
  { id: '6', title: 'Wedding Ceremony Highlights', category: 'Event', description: 'Emotional wedding documentation capturing the essence of love and celebration with beautifully crafted storytelling.', client: 'Private Client', year: '2024', duration: '8 min' },
  { id: '7', title: 'Employee Training Module', category: 'Training', description: 'Educational content designed to engage and inform employees effectively, combining learning objectives with visual storytelling.', client: 'Fortune 500 Company', year: '2024', duration: '15 min' },
  { id: '8', title: 'Environmental Awareness Campaign', category: 'Documentary', description: 'Powerful environmental documentary highlighting climate change impacts and conservation efforts.', client: 'Environmental NGO', year: '2023', duration: '30 min' },
  { id: '9', title: 'Fashion Brand Showcase', category: 'Fashion', description: 'Stylish fashion video showcasing the latest collection through artistic cinematography and dynamic editing.', client: 'Fashion House', year: '2024', duration: '6 min' }
];

export const stats = [
  { number: '500+', label: 'Projects Completed' },
  { number: '200+', label: 'Happy Clients' },
  { number: '50+', label: 'Awards Won' },
  { number: '10+', label: 'Years Experience' }
];

export const clientPlaceholders = ['CLIENT 01', 'CLIENT 02', 'CLIENT 03', 'CLIENT 04', 'CLIENT 05', 'CLIENT 06'];

// -----------------------------------------------------------------------
// Runtime-editable config (showreel + per-project video URLs).
// Loaded from /config.json at runtime so the client can change video links
// on their live server without touching the code or rebuilding.
// See public/config.json and README.md for details.
// -----------------------------------------------------------------------
export const DEFAULT_CONFIG = {
  showreelUrl: 'https://youtu.be/K_ffJVoX2ig',
  projectVideos: {},
};

export function extractYouTubeId(url) {
  if (!url) return null;
  const match = url.match(/(?:youtu\.be\/|v=|embed\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}
