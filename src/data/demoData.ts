export interface ActivityLogDemo {
  id: number;
  appName: string;
  windowTitle: string;
  startTime: string;
  duration: number; // in seconds
  source: 'OS' | 'Browser';
  url?: string;
  iconUrl?: string;
  domainTag?: string;
  notes?: string;
  isDistraction?: boolean;
  subSessions?: {
    id: number;
    title: string;
    url: string;
    iconUrl: string;
    duration: number;
  }[];
}

export const MOCK_TIMELINE_DATA: ActivityLogDemo[] = [
  {
    id: 1,
    appName: 'Notion',
    windowTitle: 'Q3 Launch Story & Customer Narrative — Notion',
    startTime: '09:15 AM',
    duration: 5400, // 1h 30m
    source: 'OS',
    notes: 'Outlined the core customer story and simplified the onboarding flow.',
  },
  {
    id: 2,
    appName: 'Google Chrome',
    windowTitle: 'Google Chrome — 3 research tabs grouped',
    startTime: '10:45 AM',
    duration: 2700, // 45m
    source: 'Browser',
    url: 'https://www.nngroup.com',
    iconUrl: '',
    domainTag: 'research',
    subSessions: [
      {
        id: 201,
        title: 'How People Read on the Web — Scanning & Clarity Study',
        url: 'https://www.nngroup.com',
        iconUrl: '',
        duration: 1200,
      },
      {
        id: 202,
        title: 'Product Launch Checklist & Storytelling Guide',
        url: 'https://stripe.com/guides',
        iconUrl: '',
        duration: 900,
      },
      {
        id: 203,
        title: 'Calm Design & Visual Hierarchy Examples',
        url: 'https://linear.app',
        iconUrl: '',
        duration: 600,
      },
    ],
  },
  {
    id: 3,
    appName: 'Focus Shield Stepped In',
    windowTitle: 'Reddit — Paused while focusing on "Q3 Launch Story"',
    startTime: '11:32 AM',
    duration: 0,
    source: 'OS',
    isDistraction: true,
    notes: 'Focus Shield gently blocked reddit.com because your active goal was "Q3 Launch Story".',
  },
  {
    id: 4,
    appName: 'Spotify',
    windowTitle: 'Spotify — Deep Focus Instrumental Playlist',
    startTime: '11:35 AM',
    duration: 3600, // 1h
    source: 'OS',
  },
  {
    id: 5,
    appName: 'Figma',
    windowTitle: 'Homepage Redesign — Customer Flow Mockup',
    startTime: '12:35 PM',
    duration: 1800, // 30m
    source: 'OS',
    notes: 'Finalized visual spacing and simplified headline hierarchy.',
  },
];

export const MOCK_AI_REFLECTIONS = {
  dailySummary: "You spent 4.5 hours in focused work today across writing, research, and design. Your Focus Shield stepped in once at 11:32 AM to protect your morning momentum.",
  chatResponses: [
    {
      query: "Where did I spend the most time today?",
      response: "Your deepest focus today was in Notion writing the Q3 Launch Story (1 hour 30 minutes), followed by 45 minutes of focused research in Chrome and 30 minutes designing in Figma."
    },
    {
      query: "Did anything pull me off track?",
      response: "At 11:32 AM, Focus Shield paused a quick visit to Reddit because your morning goal was set to 'Q3 Launch Story', helping you stay in flow."
    },
    {
      query: "Is any of this data leaving my computer?",
      response: "No. Everything shown here is encrypted and saved solely on your own computer. Even if you use AI reflections, private on-device mode runs completely offline."
    }
  ]
};
