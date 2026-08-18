// Initial seed posts array for the news feed
export const INITIAL_POSTS = [
  {
    id: "post-1",
    author: "Nyx T",
    handle: "@nyx_dev",
    avatar: "https://wiki.playvalorant.com/en-us/images/thumb/Jett_icon.png/240px-Jett_icon.png",
    title: "Jett Dash & Updraft Entry Frag on Haven!",
    content: "Entry fragging on Haven B-site with Tailwind and Updraft! Who is down for competitive Valorant queue tonight?",
    category: "Tech",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
    createdAt: "10 mins ago",
    timestampMs: Date.now() - 600000,
    likes: 42,
    isLiked: false,
    isBookmarked: true,
    commentsCount: 7,
    userId: "user-1"
  },
  {
    id: "post-2",
    author: "Desmond Miles",
    handle: "@desmond_miles",
    avatar: "https://wiki.playvalorant.com/en-us/images/thumb/Omen_icon.png/240px-Omen_icon.png",
    title: "Synchronizing Animus Memory Blocks",
    content: "Bleeding effect kicking in... Accessing memory blocks through the Animus. Currently synchronizing memories from Renaissance Italy.",
    category: "Ideas",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    createdAt: "1 hour ago",
    timestampMs: Date.now() - 3600000,
    likes: 89,
    isLiked: true,
    isBookmarked: false,
    commentsCount: 15,
    userId: "user-2"
  },
  {
    id: "post-3",
    author: "Ezio Auditore",
    handle: "@ezio_auditore",
    avatar: "https://wiki.playvalorant.com/en-us/images/thumb/Cypher_icon.png/240px-Cypher_icon.png",
    title: "Requiescat in Pace - Greetings from Firenze",
    content: "We work in the dark to serve the light. Nothing is true, everything is permitted. Enjoying the rooftop view over Florence today.",
    category: "Lifestyle",
    image: "https://images.unsplash.com/photo-1543429776-2782fc8e1acd?auto=format&fit=crop&w=800&q=80",
    createdAt: "3 hours ago",
    timestampMs: Date.now() - 10800000,
    likes: 124,
    isLiked: true,
    isBookmarked: true,
    commentsCount: 22,
    userId: "user-3"
  },
  {
    id: "post-4",
    author: "Reyna",
    handle: "@reyna_val",
    avatar: "https://wiki.playvalorant.com/en-us/images/thumb/Reyna_icon.png/240px-Reyna_icon.png",
    title: "Empress Active - 1v4 Clutch Ascent A-Site",
    content: "They never stood a chance. Dismissing past their crosshairs and taking all four down. Remember: Feed on their fear!",
    category: "Tech",
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=800&q=80",
    createdAt: "5 hours ago",
    timestampMs: Date.now() - 18000000,
    likes: 67,
    isLiked: false,
    isBookmarked: false,
    commentsCount: 9,
    userId: "user-4"
  }
];

// Initial demo user accounts (Password for all demo accounts is "password123")
// Pre-computed SHA-256 hash of "password123" is ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f
export const INITIAL_USERS = [
  {
    id: "user-1",
    name: "Nyx T",
    handle: "@nyx_dev",
    email: "nyx@example.com",
    passwordHash: "ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f",
    avatar: "https://wiki.playvalorant.com/en-us/images/thumb/Jett_icon.png/240px-Jett_icon.png"
  },
  {
    id: "user-2",
    name: "Desmond Miles",
    handle: "@desmond_miles",
    email: "desmond@example.com",
    passwordHash: "ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f",
    avatar: "https://wiki.playvalorant.com/en-us/images/thumb/Omen_icon.png/240px-Omen_icon.png"
  },
  {
    id: "user-3",
    name: "Ezio Auditore",
    handle: "@ezio_auditore",
    email: "ezio@example.com",
    passwordHash: "ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f",
    avatar: "https://wiki.playvalorant.com/en-us/images/thumb/Cypher_icon.png/240px-Cypher_icon.png"
  },
  {
    id: "user-4",
    name: "Reyna",
    handle: "@reyna_val",
    email: "reyna@example.com",
    passwordHash: "ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f",
    avatar: "https://wiki.playvalorant.com/en-us/images/thumb/Reyna_icon.png/240px-Reyna_icon.png"
  }
];

// Preset image suggestions for post creation
export const PRESET_IMAGES = [
  { label: "Esports Arena", url: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80" },
  { label: "Neon Gaming", url: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=800&q=80" },
  { label: "Florence View", url: "https://images.unsplash.com/photo-1543429776-2782fc8e1acd?auto=format&fit=crop&w=800&q=80" },
  { label: "Animus Grid", url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80" }
];
