import { ArrowUpRight, MessagesSquare, Presentation, Trophy } from 'lucide-react';
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { COLLAB_EMAIL, ecosystemData, eventStatus, findEvent, mailto, WHATSAPP_COMMUNITY_URL } from '../data/ecosystem';
import { trackPointer } from '../lib/motion';
import { submitCommunityMember } from '../services/firebase';
import { CountdownDisplay } from './common/CountdownDisplay';

interface PathStep {
  id: string;
  label: string;
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
}

const pathSteps: PathStep[] = [
  {
    id: 'learn',
    label: 'Learn',
    title: 'Learn one skill at a time',
    description: 'Short, hands-on sessions on AI tools, product building and practical engineering. You leave each one with something that works.',
    actionLabel: 'Join to get session invites',
    actionHref: '#join',
  },
  {
    id: 'build',
    label: 'Build',
    title: 'Build it in a day',
    description: 'Hackathons and build sprints where you turn an idea into a working prototype, alone or with a team.',
    actionLabel: 'See upcoming events',
    actionHref: '#events',
  },
  {
    id: 'collaborate',
    label: 'Team up',
    title: 'Find people to build with',
    description: 'Meet developers, designers and creators from colleges across India, and form a team for your next build.',
    actionLabel: 'Join the WhatsApp community',
    actionHref: WHATSAPP_COMMUNITY_URL,
  },
  {
    id: 'showcase',
    label: 'Show',
    title: 'Show what you made',
    description: 'Demo your project to the community and get feedback from engineers who have shipped before.',
    actionLabel: 'Email us your project',
    actionHref: mailto('Project showcase', 'Hi Gentricks team,\n\nI would like to show my project.\n\nProject name:\nDemo or repo link:\nWhat it does:\nTeam:\n\nThanks!'),
  },
  {
    id: 'opportunities',
    label: 'Get hired',
    title: 'Get noticed for internships',
    description: 'Internships and project roles from Gentricks and partner teams, open to people who have built something.',
    actionLabel: 'See open internships',
    actionHref: '#opportunities',
  },
  {
    id: 'launch',
    label: 'Launch',
    title: 'Turn the prototype into a product',
    description: 'Mentorship on architecture, user testing and finding your first users when a project is worth continuing.',
    actionLabel: 'Email us about your product',
    actionHref: mailto('Launch support', 'Hi Gentricks team,\n\nWe are building a product and would like support.\n\nProduct name:\nStage (prototype, MVP, live):\nWhat we need help with:\n\nThanks!'),
  },
  {
    id: 'lead',
    label: 'Lead',
    title: 'Start a chapter on your campus',
    description: 'Run meetups at your college, help juniors with their first builds and bring Gentricks events to your city.',
    actionLabel: 'Apply to lead a chapter',
    actionHref: mailto('Campus chapter lead', 'Hi Gentricks team,\n\nI would like to lead a Gentricks chapter.\n\nName:\nCollege and city:\nYear and branch:\nWhy I want to lead:\n\nThanks!'),
  },
];

const emptyForm = { full_name: '', email: '', phone: '', city: '', role: '', interests: '', consent: false };

function setParallax(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  event.currentTarget.style.setProperty('--px', x.toFixed(3));
  event.currentTarget.style.setProperty('--py', y.toFixed(3));
}

export function Homepage() {
  const [joinForm, setJoinForm] = useState(emptyForm);
  const [joinStatus, setJoinStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [activeStep, setActiveStep] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const nextEvent = ecosystemData.events.find((event) => eventStatus(event) !== 'past');
  const pastFlagship = findEvent('agentic-x-2');
  const step = pathSteps[activeStep];
  const stepIsExternal = step.actionHref.startsWith('http');

  const update = (field: keyof typeof emptyForm) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setJoinForm({ ...joinForm, [field]: event.target.value });

  const handleJoinSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setJoinStatus('submitting');
    try {
      await submitCommunityMember({ ...joinForm });
      setJoinStatus('success');
    } catch {
      setJoinStatus('error');
    }
  };

  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = pathSteps.length - 1;
    let next = activeStep;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = activeStep === last ? 0 : activeStep + 1;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = activeStep === 0 ? last : activeStep - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    setActiveStep(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      {/* Hero */}
      <section className="hero" aria-labelledby="hero-title" onPointerMove={setParallax}>
        <div className="hero-media" aria-hidden="true">
          <img src="/gentricks-signal-v1.png" alt="" width="1536" height="1024" fetchPriority="high" />
        </div>
        <svg className="hero-orbit" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <radialGradient id="orbit-dot-glow">
              <stop offset="0" stopColor="#ffd500" stopOpacity="1" />
              <stop offset="1" stopColor="#ffd500" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path id="orbit-path" d="M 140 520 C 380 720, 980 640, 1120 360 C 1230 140, 760 40, 520 170 C 300 290, 380 470, 640 470" fill="none" stroke="url(#orbit-stroke)" />
          <linearGradient id="orbit-stroke" x1="0" x2="1">
            <stop offset="0" stopColor="#ffd500" stopOpacity="0" />
            <stop offset="0.45" stopColor="#ffd500" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffd500" stopOpacity="0" />
          </linearGradient>
          <g className="orbit-dot">
            <circle r="26" fill="url(#orbit-dot-glow)" />
            <circle r="5" fill="#ffd500" />
            <animateMotion dur="14s" repeatCount="indefinite" rotate="auto">
              <mpath href="#orbit-path" />
            </animateMotion>
          </g>
        </svg>

        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="hero-kicker"><span className="live-dot" aria-hidden="true" />A student tech community across India</p>
            <h1 id="hero-title" className="hero-title">
              <span className="line"><span>Build something</span></span>
              <span className="line"><span>real with students</span></span>
              <span className="line"><span>across India.</span></span>
            </h1>
            <p className="hero-lede">
              Gentricks runs hackathons, workshops and webinars. You learn a skill, build a project, and show it to people who can help you grow.
            </p>
            <div className="actions hero-actions">
              <a href="#join" className="btn btn-primary btn-lg">Join the community</a>
              <a href="#events" className="btn btn-ghost btn-lg">See events</a>
            </div>
          </div>

          {nextEvent && (
            <a href={`#events/${nextEvent.id}`} className="hero-event glass" onPointerMove={trackPointer}>
              <span className="hero-event-top">
                <span className="tag tag-live"><span className="live-dot" aria-hidden="true" />Registrations open</span>
                <ArrowUpRight size={18} aria-hidden="true" className="hero-event-arrow" />
              </span>
              <strong className="hero-event-title">{nextEvent.title}</strong>
              <span className="hero-event-meta">{nextEvent.dates}, {nextEvent.format === 'online' ? 'online' : nextEvent.venue}</span>
              <CountdownDisplay target={nextEvent.startsAt} size="sm" />
            </a>
          )}
        </div>
        <div className="hero-fade" aria-hidden="true" />
      </section>

      {/* What we do */}
      <section className="section" aria-labelledby="what-title">
        <div className="wrap">
          <header className="section-head" data-reveal>
            <h2 id="what-title" className="section-title">What we do</h2>
            <p className="section-intro">Three ways in. Most people start with one and end up doing all three.</p>
          </header>

          <div className="bento">
            <article className="bento-card bento-feature spot" onPointerMove={trackPointer} data-reveal>
              <img src="/images/community-builders-hero.jpg" alt="" className="bento-bg" loading="lazy" />
              <div className="bento-body">
                <Trophy size={22} aria-hidden="true" className="bento-icon" />
                <h3>Hackathons</h3>
                <p>Build in a team, ship a demo, and get judged on what you actually made.</p>
                <a href="#events" className="link-arrow">See hackathons <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            </article>
            <article className="bento-card spot" onPointerMove={trackPointer} data-reveal style={{ '--d': '80ms' } as React.CSSProperties}>
              <Presentation size={22} aria-hidden="true" className="bento-icon" />
              <h3>Workshops and webinars</h3>
              <p>Short, practical sessions. You learn by doing, not by watching slides for hours.</p>
            </article>
            <article className="bento-card spot" onPointerMove={trackPointer} data-reveal style={{ '--d': '160ms' } as React.CSSProperties}>
              <MessagesSquare size={22} aria-hidden="true" className="bento-icon" />
              <h3>Community</h3>
              <p>Find teammates, ask questions, share your project and hear about opportunities first.</p>
              <a href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noreferrer" className="link-arrow">Join on WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></a>
            </article>
          </div>
        </div>
      </section>

      {/* Featured event */}
      {nextEvent && (
        <section className="section featured" aria-labelledby="featured-title">
          <div className="wrap">
            <div className="featured-panel spot" onPointerMove={trackPointer} data-reveal>
              <div className="featured-main">
                <p className="tag tag-live"><span className="live-dot" aria-hidden="true" />Next hackathon</p>
                <h2 id="featured-title" className="featured-title">{nextEvent.title}</h2>
                <p className="featured-lede">{nextEvent.tagline}</p>
                <CountdownDisplay target={nextEvent.startsAt} size="lg" />
                <dl className="facts">
                  <div><dt>Date</dt><dd>{nextEvent.dates}</dd></div>
                  <div><dt>Where</dt><dd>Online</dd></div>
                  <div><dt>Teams</dt><dd>{nextEvent.teamSize}</dd></div>
                  <div><dt>Entry</dt><dd>{nextEvent.fee}</dd></div>
                </dl>
                <div className="actions">
                  <a href={nextEvent.link} target="_blank" rel="noreferrer" className="btn btn-primary">Register your team</a>
                  <a href={`#events/${nextEvent.id}`} className="btn btn-ghost">Tracks, prizes and rules</a>
                </div>
              </div>

              {nextEvent.prizes && (
                <ol className="featured-prizes" aria-label="Prizes">
                  {nextEvent.prizes.map((prize) => (
                    <li key={prize.place}>
                      <span className="prize-place">{prize.place}</span>
                      <span>
                        <strong>{prize.title}</strong>
                        <small>{prize.copy}</small>
                      </span>
                    </li>
                  ))}
                  {nextEvent.partners?.[0] && (
                    <li className="featured-sponsors">
                      <span>{nextEvent.partners[0].label}</span>
                      <strong>{nextEvent.partners[0].names.join(' and ')}</strong>
                    </li>
                  )}
                </ol>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Path */}
      <section className="section" aria-labelledby="path-title">
        <div className="wrap">
          <header className="section-head" data-reveal>
            <h2 id="path-title" className="section-title">Where you can go from here</h2>
            <p className="section-intro">Most people start by learning and building. Pick any step to see what it involves.</p>
          </header>

          <div className="path" data-reveal style={{ '--progress': activeStep / (pathSteps.length - 1) } as React.CSSProperties}>
            <div className="path-steps" role="tablist" aria-label="Steps in the Gentricks path">
              <div className="path-rail" aria-hidden="true"><span /></div>
              {pathSteps.map((item, index) => (
                <button
                  key={item.id}
                  ref={(el) => { tabRefs.current[index] = el; }}
                  role="tab"
                  type="button"
                  id={`path-tab-${item.id}`}
                  aria-selected={activeStep === index}
                  aria-controls="path-panel"
                  tabIndex={activeStep === index ? 0 : -1}
                  className={'path-step' + (index <= activeStep ? ' is-reached' : '') + (index === activeStep ? ' is-active' : '')}
                  onClick={() => setActiveStep(index)}
                  onKeyDown={onTabKey}
                >
                  <span className="path-dot" aria-hidden="true">{index + 1}</span>
                  <span className="path-label">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div id="path-panel" role="tabpanel" aria-labelledby={`path-tab-${step.id}`} className="path-panel glass" key={step.id}>
            <div>
              <span className="path-count">Step {activeStep + 1} of {pathSteps.length}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
            <a
              href={step.actionHref}
              target={stepIsExternal ? '_blank' : undefined}
              rel={stepIsExternal ? 'noreferrer' : undefined}
              className="btn btn-primary"
            >
              {step.actionLabel}
            </a>
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="our-story" className="section story-section" aria-labelledby="story-title">
        <div className="wrap story-grid">
          <div className="story-copy" data-reveal>
            <h2 id="story-title" className="section-title">Why we started</h2>
            <p className="story-lead">
              Talent isn&apos;t the problem. Students have ideas, but not always the skills, teammates or opportunities to build them.
            </p>
            <p>
              So we built a community where you don&apos;t just attend sessions. You build something, get feedback, and meet other people doing the same.
            </p>
          </div>

          {pastFlagship && (
            <a href={`#events/${pastFlagship.id}`} className="recap spot" onPointerMove={trackPointer} data-reveal style={{ '--d': '120ms' } as React.CSSProperties}>
              <span className="recap-top">
                <span className="tag">Co-organised by Gentricks</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
              <strong className="recap-title">{pastFlagship.title}</strong>
              <span className="recap-copy">{pastFlagship.tagline}</span>
              <span className="recap-stats">
                <span><strong>3</strong><small>tracks: agentic AI, robotics and Graphify</small></span>
                <span><strong>9 Dec</strong><small>final round, 2026</small></span>
                <span><strong>Woxsen</strong><small>University, Hyderabad</small></span>
              </span>
            </a>
          )}
        </div>
      </section>

      {/* Join */}
      <section id="join" className="section join" aria-labelledby="join-title">
        <div className="join-glow" aria-hidden="true" />
        <div className="wrap join-grid">
          <div className="join-copy" data-reveal>
            <h2 id="join-title" className="section-title section-title-lg">Bring an idea, or just curiosity.</h2>
            <p>Tell us a little about you and we&apos;ll send you events, sessions and openings that fit.</p>
            <p className="join-alt">
              Prefer chat? <a href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noreferrer">Join the WhatsApp community</a>
            </p>
          </div>

          <div className="join-panel glass" data-reveal style={{ '--d': '100ms' } as React.CSSProperties}>
            {joinStatus === 'success' ? (
              <div className="join-done" role="status">
                <span className="join-done-mark" aria-hidden="true" />
                <h3>You&apos;re in.</h3>
                <p>We&apos;ll email you when the next event or session opens. Meanwhile, say hello in the WhatsApp community.</p>
                <a href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noreferrer" className="btn btn-primary">Open WhatsApp community</a>
              </div>
            ) : (
              <form className="join-form" onSubmit={handleJoinSubmit}>
                <label className="field"><span>Full name</span><input required autoComplete="name" value={joinForm.full_name} onChange={update('full_name')} /></label>
                <label className="field"><span>Email</span><input required type="email" autoComplete="email" value={joinForm.email} onChange={update('email')} /></label>
                <label className="field"><span>Phone</span><input required type="tel" autoComplete="tel" placeholder="+91" value={joinForm.phone} onChange={update('phone')} /></label>
                <label className="field"><span>City</span><input required autoComplete="address-level2" value={joinForm.city} onChange={update('city')} /></label>
                <label className="field">
                  <span>I am a</span>
                  <select required value={joinForm.role} onChange={update('role')}>
                    <option value="">Choose one</option>
                    <option>Builder</option><option>Creator</option><option>Student</option><option>Entrepreneur</option>
                  </select>
                </label>
                <label className="field">
                  <span>Most interested in</span>
                  <select required value={joinForm.interests} onChange={update('interests')}>
                    <option value="">Choose one</option>
                    <option>Events and workshops</option><option>Hackathons and projects</option><option>Internships</option><option>Starting up</option>
                  </select>
                </label>
                <label className="consent">
                  <input required type="checkbox" checked={joinForm.consent} onChange={(event) => setJoinForm({ ...joinForm, consent: event.target.checked })} />
                  <span>
                    I agree to Gentricks using these details to send me community updates, events and opportunities, as described in the{' '}
                    <a href="#privacy-policy">privacy policy</a>.
                  </span>
                </label>
                <div className="form-foot">
                  <button type="submit" className="btn btn-primary btn-lg" disabled={joinStatus === 'submitting'}>
                    {joinStatus === 'submitting' ? 'Joining…' : 'Join the community'}
                  </button>
                  {joinStatus === 'error' && (
                    <p className="form-error" role="alert">
                      Your details weren&apos;t saved. Check your connection and try again, or email {COLLAB_EMAIL}.
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
