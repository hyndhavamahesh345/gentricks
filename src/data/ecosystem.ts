export interface CommunityRecord {
  id: string;
  name: string;
  focus?: string;
}

export interface EventTrack {
  label: string;
  name: string;
  copy: string;
  tags?: string[];
}

export interface EventStep {
  title: string;
  copy: string;
  when?: string;
}

export interface EventPrize {
  place: string;
  title: string;
  copy: string;
}

export interface EventWinner {
  /** '1st', '2nd', '3rd' go on the podium; anything else (e.g. 'Best use of Graphify') is shown as a special award */
  place: string;
  team: string;
  project?: string;
  summary?: string;
  members?: string[];
  college?: string;
  track?: string;
  link?: string;
}

/**
 * Placeholder winners, only shown when the URL ends with ?preview-winners
 * (e.g. #events/agentic-x-2?preview-winners) so the layout can be reviewed
 * before real results are added. Never shown on the normal page.
 */
export const SAMPLE_WINNERS: EventWinner[] = [
  { place: '1st', team: 'Sample team A', project: 'Project name', summary: 'One or two lines on what the project does and why it stood out.', members: ['Member one', 'Member two', 'Member three'], college: 'College name', track: 'Agentic AI', link: '#' },
  { place: '2nd', team: 'Sample team B', project: 'Project name', summary: 'One or two lines on what the project does.', members: ['Member one', 'Member two'], college: 'College name', track: 'Robotics & autonomous systems' },
  { place: '3rd', team: 'Sample team C', project: 'Project name', summary: 'One or two lines on what the project does.', members: ['Member one', 'Member two', 'Member three', 'Member four'], college: 'College name', track: 'Agentic AI' },
  { place: 'Best use of Graphify', team: 'Sample team D', project: 'Project name', summary: 'What they built with Graphify.', members: ['Member one', 'Member two'], college: 'College name' },
];

export interface EventCriterion {
  label: string;
  weight: number;
  copy: string;
}

export interface EventRecord {
  id: string;
  title: string;
  tagline?: string;
  /** ISO start, used for the countdown and to decide whether the event is over */
  startsAt: string;
  endsAt?: string;
  format: 'in-person' | 'online' | 'hybrid';
  category?: 'hackathon' | 'workshop' | 'meetup' | 'conference';
  status?: 'upcoming' | 'ongoing' | 'past';
  venue?: string;
  dates?: string;
  teamSize?: string;
  fee?: string;
  round1Deadline?: string;
  shortlistDate?: string;
  link?: string;
  description?: string;
  role?: string;
  partners?: { label: string; names: string[] }[];
  overview?: string[];
  audience?: { title: string; copy: string }[];
  tracks?: EventTrack[];
  timeline?: EventStep[];
  prizes?: EventPrize[];
  winners?: EventWinner[];
  recognition?: { title: string; copy?: string }[];
  judging?: EventCriterion[];
  rules?: { title: string; copy: string }[];
  faq?: { q: string; a: string }[];
  communityId?: string;
  bannerImage?: string;
}

export const WHATSAPP_COMMUNITY_URL = 'https://chat.whatsapp.com/F6F4Z2NukhG52S7xP9on9J';
export const COLLAB_EMAIL = 'collab@gentricks.in';
export const SUPPORT_EMAIL = 'support@gentricks.in';
export const WHATSAPP_APPLY_NUMBER = '916305081722';

export function mailto(subject: string, body?: string, to: string = COLLAB_EMAIL): string {
  const params = [`subject=${encodeURIComponent(subject)}`];
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${to}?${params.join('&')}`;
}

export const ADD_EVENT_MAILTO = mailto(
  'Add an event to Gentricks',
  'Hi Gentricks team,\n\nWe would like to add our event to the Gentricks events page.\n\nEvent title:\nDates and time:\nVenue / format (in-person, online, hybrid):\nRegistration link:\nOrganisation / community:\nShort description:\n\nThank you!',
);

export function buildWhatsAppApplyUrl(title: string, organization?: string): string {
  const orgSuffix = organization ? ` (${organization})` : '';
  const message = `Hi Gentricks team, I'm interested in the ${title} role${orgSuffix}. Please share the next steps to apply.`;
  return `https://wa.me/${WHATSAPP_APPLY_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Status from the dates when we have them, so events don't need manual flipping to "past". */
export function eventStatus(event: EventRecord, now: number = Date.now()): 'upcoming' | 'ongoing' | 'past' {
  const start = Date.parse(event.startsAt);
  const end = Date.parse(event.endsAt ?? event.startsAt);
  if (Number.isNaN(start)) return event.status ?? 'upcoming';
  if (now < start) return 'upcoming';
  if (now <= (Number.isNaN(end) ? start : end)) return 'ongoing';
  return 'past';
}

export const statusLabels = {
  upcoming: 'Registrations open',
  ongoing: 'Happening now',
  past: 'Finished',
} as const;

/** Main button text: once an event has started we stop asking people to register. */
export function eventActionLabel(event: EventRecord): string {
  return eventStatus(event) === 'ongoing' ? 'Go to the event site' : 'Register your team';
}

export interface OpportunityRecord {
  id: string;
  title: string;
  type: 'internship';
  organization?: string;
  mode?: string;
  duration?: string;
  stipend?: string;
  deadline?: string;
  dates?: string;
  description?: string;
  link?: string;
  communityId?: string;
}

const onlineHackathon: EventRecord = {
  id: 'gentricks-online-hackathon',
  title: 'Gentricks Online Hackathon',
  tagline: 'Build and ship your own software product in one round, from anywhere in India.',
  startsAt: '2027-01-22T00:00:00+05:30',
  endsAt: '2027-01-22T23:59:59+05:30',
  format: 'online',
  category: 'hackathon',
  status: 'upcoming',
  venue: 'Online, open across India',
  dates: '22 Jan 2027',
  teamSize: '1–5 people',
  fee: '₹99 per person',
  link: 'https://hackathon.gentricks.in',
  description: 'A single-round online hackathon. Pick a problem worth solving, build a working software product, and submit your repo and demo.',
  role: 'Organiser',
  partners: [{ label: 'Sponsored by', names: ['CodeCrafters', 'Graphify'] }],
  overview: [
    'A focused, single-round online hackathon on 22 Jan 2027. Pick a problem worth solving, build your own software system from scratch, and put real code and a demo on the table.',
    'It isn’t limited to one college or city. Anyone building, designing or exploring ideas in India can take part.',
  ],
  audience: [
    { title: 'Students', copy: 'College students who want to build a real project and ship it with peers.' },
    { title: 'Developers', copy: 'Frontend, backend, AI and full-stack engineers turning ideas into working code.' },
    { title: 'Entrepreneurs', copy: 'Early founders testing a product idea and looking for co-builders.' },
  ],
  tracks: [
    {
      label: 'Track 1',
      name: 'Build your own system',
      copy: 'Any original software product: web or mobile apps, AI/ML tools, developer utilities, SaaS or automation that solves a real problem.',
      tags: ['Web & mobile', 'AI / ML', 'Dev tools', 'Automation'],
    },
    {
      label: 'Track 2 · Sponsor track',
      name: 'Graphify track',
      copy: 'Build a software product or system powered by Graphify. Software only; hardware and physical prototypes aren’t included.',
      tags: ['Graphify', 'Software only'],
    },
  ],
  timeline: [
    { title: 'Register', copy: 'Sign up solo or as a team of up to five.', when: 'Open now' },
    { title: 'Build online', copy: 'Design, code and ship your software product.', when: '22 Jan 2027' },
    { title: 'Submit', copy: 'Share a public GitHub repo and a working demo video before the deadline.', when: '22 Jan 2027' },
    { title: 'Results', copy: 'Single-round judging, final results and certificates.', when: 'After judging' },
  ],
  prizes: [
    { place: '1st', title: '2-year VIP CodeCrafters membership', copy: 'For every member of the winning team. Unlocks all CodeCrafters challenges.' },
    { place: '2nd', title: '1-year VIP CodeCrafters membership', copy: 'For every member of the second-place team.' },
    { place: '3rd', title: '6-month VIP CodeCrafters membership', copy: 'For every member of the third-place team.' },
  ],
  recognition: [
    { title: 'Certificates for every valid submission', copy: 'Everyone who completes and submits a valid project gets an official certificate.' },
    { title: 'Top team certificates', copy: 'Standout teams picked after demos and judging get top-team recognition.' },
  ],
  rules: [
    { title: 'Software only', copy: 'Only software systems and digital products are eligible. No hardware or physical prototypes.' },
    { title: 'Original work', copy: 'All code, designs and assets must be your team’s own, made for this hackathon.' },
    { title: 'Repo and demo video', copy: 'Every submission needs a public GitHub repository and a short working demo video.' },
    { title: 'Teams of 1–5', copy: 'Go solo or team up with up to four others from anywhere in India.' },
    { title: 'One deadline', copy: 'Projects must be submitted before the official deadline on 22 Jan 2027.' },
    { title: 'Code of conduct', copy: 'Respect participants, mentors and organisers. Harassment or plagiarism means disqualification.' },
  ],
  faq: [
    { q: 'Who can take part?', a: 'Students, developers and early founders from anywhere in India. You don’t need to be from a particular college or city.' },
    { q: 'Can I take part alone?', a: 'Yes. Teams can have 1 to 5 members, so you can enter solo.' },
    { q: 'How much does it cost?', a: '₹99 per person. You pay during registration on hackathon.gentricks.in.' },
    { q: 'What do I need to submit?', a: 'A public GitHub repository and a short video showing your product working.' },
    { q: 'Can I build hardware?', a: 'No. Both tracks are for software systems and digital products only.' },
    { q: 'Will I get a certificate?', a: 'Yes, if you complete and submit a valid project. Top teams get an additional recognition certificate.' },
  ],
};

const agenticX: EventRecord = {
  id: 'agentic-x-2',
  title: 'AGENTIC X 2.0',
  tagline: 'A three-track AI and robotics hackathon at Future Tech Summit ’26.',
  startsAt: '2026-12-09T09:00:00+05:30',
  endsAt: '2026-12-09T23:59:59+05:30',
  format: 'in-person',
  category: 'hackathon',
  status: 'past',
  venue: 'Woxsen University, Hyderabad',
  dates: '9 Dec 2026',
  teamSize: '2–4 people',
  round1Deadline: '27 Nov',
  shortlistDate: '28 Nov',
  link: 'https://fts.aircwou.in/hackathon',
  description: 'A three-track hackathon on agentic AI, robotics and the best use of Graphify, part of Future Tech Summit ’26, co-organised by Gentricks.',
  role: 'Co-organiser',
  // Optional per team: project, summary, members, college, track, link.
  // Two entries with the same place are shown as joint winners.
  winners: [
    { place: '1st', team: 'Honey potato' },
    { place: '2nd', team: 'Libotix' },
    { place: '3rd', team: 'Team Hallucinators' },
    { place: '3rd', team: 'Unstoppable Force' },
    { place: 'Best use of Graphify', team: 'Hythrix' },
  ],
  partners: [
    { label: 'In collaboration with', names: ['Gentricks', 'TruScholar', 'Embarko', 'code.in'] },
    { label: 'AI technical partner', names: ['Adaption'] },
  ],
  overview: [
    'AGENTIC X 2.0 was the hackathon of Future Tech Summit ’26 at Woxsen University, Hyderabad. Teams worked across three tracks, from digital reasoning agents to intelligent physical machines, plus a track for the best use of Graphify.',
    'Gentricks co-organised it. It’s the kind of event we want to bring to more cities across India.',
  ],
  tracks: [
    {
      label: 'Track 1 · Software',
      name: 'Agentic AI',
      copy: 'Autonomous agents and multi-agent systems that reason, plan, use tools and run real workflows.',
      tags: ['Multi-agent systems', 'Planning', 'LLM orchestration', 'Automation'],
    },
    {
      label: 'Track 2 · Hardware',
      name: 'Robotics & autonomous systems',
      copy: 'Intelligent machines for the physical world.',
      tags: ['Robotics', 'Autonomy', 'Sensors'],
    },
    {
      label: 'Track 3 · Sponsor track',
      name: 'Best use of Graphify',
      copy: 'A track for the team that made the best use of Graphify in their project.',
      tags: ['Graphify'],
    },
  ],
  timeline: [
    { title: 'Idea and prototype', copy: 'Problem statement, architecture, tech stack and an early proof of concept, submitted online.', when: 'Round 1 · closed 27 Nov' },
    { title: 'Shortlist', copy: 'Finalists announced.', when: '28 Nov' },
    { title: 'Final build and demo', copy: 'Finalists built, deployed and presented working prototypes to a jury on campus.', when: '9 Dec · Woxsen University' },
  ],
  recognition: [
    { title: '15+ internship opportunities', copy: 'With the AI Research Centre and partner startups.' },
    { title: '1 month of Graphify', copy: 'For the team that won the best use of Graphify track.' },
    { title: 'Summit access', copy: 'Free entry to all Future Tech Summit ’26 technical talks.' },
  ],
};

export const ecosystemData: {
  communities: CommunityRecord[];
  events: EventRecord[];
  opportunities: OpportunityRecord[];
} = {
  communities: [],
  events: [onlineHackathon, agenticX],
  opportunities: [
    {
      id: 'fullstack-intern-starter',
      title: 'Developer intern',
      type: 'internship',
      organization: 'Gentricks partner network',
      mode: 'Remote or hybrid',
      duration: '8–12 weeks',
      stipend: 'Unpaid',
      deadline: 'Rolling applications',
      description: 'Build React, TypeScript and API-driven web apps alongside early-stage engineering teams.',
    },
    {
      id: 'ai-systems-intern-starter',
      title: 'Gen AI intern',
      type: 'internship',
      organization: 'Gentricks',
      mode: 'Remote',
      duration: '8 weeks',
      stipend: 'Unpaid',
      deadline: 'Rolling applications',
      description: 'Prototype agent workflows, LLM integrations and evaluation pipelines with mentors who build them.',
    },
    {
      id: 'product-design-intern-starter',
      title: 'Design intern',
      type: 'internship',
      organization: 'Gentricks and partners',
      mode: 'Remote',
      duration: '6–8 weeks',
      stipend: 'Unpaid',
      deadline: 'Rolling applications',
      description: 'Design interfaces, small design systems and demos for developer tools and student-led products.',
    },
  ],
};

export function findEvent(id: string): EventRecord | undefined {
  return ecosystemData.events.find((event) => event.id === id);
}

export type TrackName = 'Builders' | 'Creators' | 'Students' | 'Entrepreneurs';

export interface Track {
  name: TrackName;
  summary: string;
  who: string;
  what: string;
  get: string;
  photo: string;
  photoAlt: string;
}

export const tracks: Track[] = [
  {
    name: 'Builders',
    summary: 'Write code and ship working prototypes.',
    who: 'Engineers building web apps, AI systems and open-source tools.',
    what: 'Ship working software, join weekend hackathons and review code with peers.',
    get: 'Hackathon entries, teammates for your next build, and feedback from experienced developers.',
    photo: 'https://images.pexels.com/photos/6804068/pexels-photo-6804068.jpeg?auto=compress&cs=tinysrgb&w=1200',
    photoAlt: 'Two developers working through code together on a laptop.',
  },
  {
    name: 'Creators',
    summary: 'Design interfaces, make demos, explain tech.',
    who: 'Product designers, UI/UX folks and people who explain technology well.',
    what: 'Design real interfaces, publish case studies and demo creative tech.',
    get: 'Design challenges, a place to show your work, and builders who need a designer.',
    photo: 'https://images.pexels.com/photos/37178232/pexels-photo-37178232.jpeg?auto=compress&cs=tinysrgb&w=1200',
    photoAlt: 'A designer sketching interface ideas.',
  },
  {
    name: 'Students',
    summary: 'Learn a stack and build a portfolio that proves it.',
    who: 'College students and early programmers who want proof of work.',
    what: 'Learn modern stacks, compete in inter-college hackathons and publish live projects.',
    get: 'Skill sprints, campus chapter roles and introductions to partner teams.',
    photo: 'https://images.pexels.com/photos/7128975/pexels-photo-7128975.jpeg?auto=compress&cs=tinysrgb&w=1200',
    photoAlt: 'A student studying with a laptop.',
  },
  {
    name: 'Entrepreneurs',
    summary: 'Turn a hackathon project into a product.',
    who: 'Early founders turning prototypes into products.',
    what: 'Test your architecture, meet student engineers and run early user trials.',
    get: 'Mentor office hours, demo days and help with your first users.',
    photo: 'https://images.pexels.com/photos/7213187/pexels-photo-7213187.jpeg?auto=compress&cs=tinysrgb&w=1200',
    photoAlt: 'A small founding team discussing a plan.',
  },
];
