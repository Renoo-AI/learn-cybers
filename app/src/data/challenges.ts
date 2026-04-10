export type ChallengeType = 'robots' | 'url_params' | 'cookie';

export interface Challenge {
  id: string;
  title: string;
  type: ChallengeType;
  scenario: string;
  mission: string;
  hints: string[];
  flag: string;
  xpReward: number;
}

export const challenges: Record<string, Challenge> = {
  'robots-txt': {
    id: 'robots-txt',
    title: 'Robots.txt Explorer',
    type: 'robots',
    scenario: "You've stumbled upon a mysterious server. Administrators often leave notes for search engine bots in a specific file. Can you find it?",
    mission: "Find the hidden flag by navigating to the file that tells web crawlers where they aren't allowed to go.",
    hints: [
      "Search engines look for a file named 'robots.txt' at the root of a domain.",
      "Try appending '/robots.txt' to the URL.",
      "Look for the Disallow path in the file, it might contain the flag!"
    ],
    flag: 'FLAG{b0ts_h1dd3n_s3cr3t}',
    xpReward: 100
  },
  'url-params': {
    id: 'url-params',
    title: 'URL Tampering',
    type: 'url_params',
    scenario: "You're viewing a guest portal. The application relies on a URL parameter to determine your access level.",
    mission: "Change the URL parameter to upgrade your role to 'admin' and retrieve the flag.",
    hints: [
      "Look at the address bar. Is there a query parameter like '?role=guest'?",
      "What happens if you change 'guest' to 'admin'?",
      "Submit the URL with the modified role parameter."
    ],
    flag: 'FLAG{p4r4m_m4n1pul4t10n}',
    xpReward: 150
  },
  'cookie-tampering': {
    id: 'cookie-tampering',
    title: 'Cookie Monster',
    type: 'cookie',
    scenario: "The server trusts your session cookie completely. It checks the cookie to see if you are an authenticated user.",
    mission: "Use the developer tools simulator to modify your 'auth_token' cookie and bypass the login check.",
    hints: [
      "Check the simulated 'Cookies' tab.",
      "Find the cookie named 'auth_token' which is set to 'guest'.",
      "Change the value of 'auth_token' to 'admin' and reload the page."
    ],
    flag: 'FLAG{n3v3r_trus7_c00k13s}',
    xpReward: 200
  }
};
