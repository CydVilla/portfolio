export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  appStoreUrl?: string;
}

// The first three are featured on the home page.
export const projects: Project[] = [
  {
    title: 'Cooketario',
    description:
      'A family cookbook for iPhone, live on the App Store. Save recipes from websites, TikTok and Instagram posts, screenshots or recipe cards, share cookbooks with family, and cook step by step with timers. Built in SwiftUI with a Cloudflare Workers backend.',
    image: '/assets/projects/cooketario.jpg',
    tags: ['SwiftUI', 'iOS', 'Cloudflare Workers', 'TypeScript'],
    liveUrl: 'https://cooketario.app',
    appStoreUrl: 'https://apps.apple.com/app/id6827695004',
  },
  {
    title: 'StellaFrame',
    description:
      'Website widgets for Google reviews, Instagram feeds, FAQs, event calendars and more, added to any site with two lines of HTML. Each page loads about 16 to 27 KB. Widgets can also be built by asking Claude, through its MCP server.',
    image: '/assets/projects/stellaframe.jpg',
    tags: ['TypeScript', 'Preact', 'Express', 'MCP', 'SaaS'],
    liveUrl: 'https://stellaframe.com',
  },
  {
    title: 'Get Morganized',
    description:
      'The website for a professional resume writing service, with its Google reviews and Instagram feed embedded through StellaFrame.',
    image: '/assets/projects/get-morganized.jpg',
    tags: ['React', 'TypeScript', 'Business Website'],
    githubUrl: 'https://github.com/CydVilla/get-morganized',
    liveUrl: 'https://getmorganizedtoday.com/',
  },
  {
    title: 'DuoBridge',
    description:
      'A macOS command-line tool and MCP server that lets coding agents drive and test iOS apps on simulators and real iPhones, including folding, unfolding and turning the iPhone Duo.',
    image: '/assets/projects/duobridge.jpg',
    tags: ['TypeScript', 'MCP', 'iOS', 'Developer Tools'],
    githubUrl: 'https://github.com/CydVilla/duobridge',
  },
  {
    title: 'Peckish',
    description:
      "An AI ordering agent for DoorDash, built on Claude and DoorDash's official CLI. It searches, compares totals with fees included and builds the cart; you approve every order. Runs in the terminal, as a local web app or as an MCP server.",
    image: '/assets/projects/peckish.jpg',
    tags: ['TypeScript', 'Claude', 'MCP', 'AI Agent'],
    githubUrl: 'https://github.com/CydVilla/peckish',
    liveUrl: 'https://cydvilla.github.io/peckish/',
  },
  {
    title: 'Pour Finder',
    description:
      'A community map of cheap beer deals, starting in Massachusetts. Every price shows when it was last verified, and anyone can confirm or retire a deal in one tap without an account.',
    image: '/assets/projects/pour-finder.jpg',
    tags: ['TypeScript', 'PostgreSQL', 'Maps'],
    githubUrl: 'https://github.com/CydVilla/pour-finder',
    liveUrl: 'https://pour-finder.vercel.app',
  },
  {
    title: 'Slop Hero',
    description:
      'A Clone Hero-style rhythm game for the Tesla in-car browser. Upload a song for an auto-generated chart, import Clone Hero songs, or build your own in the editor.',
    image: '/assets/projects/slop-hero.jpg',
    tags: ['TypeScript', 'Web Audio API', 'Game'],
    githubUrl: 'https://github.com/CydVilla/slop-hero',
    liveUrl: 'https://slop-hero-silk.vercel.app',
  },
  {
    title: 'cso2iso',
    description:
      'Converts compressed .cso and .zso disc images to .iso, and .iso back to .cso. A single download for Windows, macOS and Linux, or convert in the browser with nothing uploaded.',
    image: '/assets/projects/cso2iso.jpg',
    tags: ['CLI', 'Cross-platform', 'Open Source'],
    githubUrl: 'https://github.com/CydVilla/cso-to-iso',
    liveUrl: 'https://cydvilla.github.io/cso-to-iso/',
  },
];
