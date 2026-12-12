import { Zap, Hammer, Users, Trophy, Rocket, Flag, PenTool, Lightbulb, Mail } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { submitCommunityMember } from '../services/firebase';

interface EcosystemStep {
  id: string;
  label: string;
  tag: string;
  icon: typeof Zap;
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
  isEmail?: boolean;
  contactNote?: string;
}

const ecosystemSteps: EcosystemStep[] = [
  {
    id: 'learn',
    label: 'LEARN',
    tag: 'Skill Sprints',
    icon: Zap,
    title: 'Learn by building',
    description: 'Hands-on learning sprints, sessions, and workshops covering AI tools, product building, and practical engineering.',
    actionLabel: 'Join Learning Sprints',
    actionHref: '#join',
  },
  {
    id: 'build',
    label: 'BUILD',
    tag: 'Hackathons & Sprints',
    icon: Hammer,
    title: 'Turn Ideas Into Working Software',
    description: 'Participate in weekend build challenges and flagship hackathons like AGENTIC X 2.0. Ship functional prototypes with real technical depth.',
    actionLabel: 'Explore Hackathons & Events',
    actionHref: '#events',
  },
  {
    id: 'collaborate',
    label: 'COLLABORATE',
    tag: 'Community & Squads',
    icon: Users,
    title: 'Find Your Co-Builders & Team',
    description: 'Connect with fellow developers, UI designers, and creators across India. Form squads for hackathons and open-source builds.',
    actionLabel: 'Join WhatsApp Community',
    actionHref: 'https://chat.whatsapp.com/F6F4Z2NukhG52S7xP9on9J',
  },
  {
    id: 'showcase',
    label: 'SHOWCASE',
    tag: 'Project Showcase',
    icon: Trophy,
    title: 'Share Your Project With The Community',
    description: 'Built something exciting? Showcase your project or demo to the community, receive feedback from experienced engineers, and build proof of work.',
    actionLabel: 'Share Your Project',
    actionHref: 'mailto:collab@gentricks.in?subject=Project%20Showcase%20Submission&body=Hi%20GENTRICKS%20Team%2C%0A%0AI%20would%20like%20to%20showcase%20my%20project%20at%20GENTRICKS.%0A%0AProject%20Name%3A%0ADemo%20%2F%20Repo%20Link%3A%0ABrief%20Summary%3A%0ABuilders%20%2F%20Team%3A%0A%0AThank%20you!',
    isEmail: true,
    contactNote: 'Have a project to demo? Send details to',
  },
  {
    id: 'opportunities',
    label: 'OPPORTUNITIES',
    tag: 'Careers & Roles',
    icon: Rocket,
    title: 'Access Real Industry Opportunities',
    description: 'Get discovered for software engineering internships, startup roles, freelance gigs, and project bounties directly through GENTRICKS network partners.',
    actionLabel: 'View Open Opportunities',
    actionHref: '#opportunities',
  },
  {
    id: 'launch',
    label: 'LAUNCH',
    tag: 'Prototypes to Products',
    icon: Flag,
    title: 'Launch With Us & Scale',
    description: 'Ready to turn your prototype into an early startup or product? Get mentorship on system architecture, user testing, and early distribution.',
    actionLabel: 'Launch With Us',
    actionHref: 'mailto:collab@gentricks.in?subject=Startup%20Launch%20Inquiry&body=Hi%20GENTRICKS%20Team%2C%0A%0AWe%20are%20building%20a%20product%2Fstartup%20and%20looking%20for%20ecosystem%20support%20and%20mentorship.%0A%0AProduct%20Name%3A%0AStage%20(Prototype%20%2F%20MVP%20%2F%20Live)%3A%0AWhat%20we%20need%20help%20with%3A%0A%0AThank%20you!',
    isEmail: true,
    contactNote: 'Building an early product or startup? Connect with our team at',
  },
  {
    id: 'lead',
    label: 'LEAD',
    tag: 'Campus Leadership',
    icon: Users,
    title: 'Build the Ecosystem In Your Campus',
    description: 'Start a GENTRICKS chapter at your college, organize local developer meetups, mentor junior builders, and foster grassroots innovation.',
    actionLabel: 'Lead a Campus Chapter',
    actionHref: 'mailto:collab@gentricks.in?subject=Campus%20Chapter%20Lead%20Application&body=Hi%20GENTRICKS%20Team%2C%0A%0AI%20am%20interested%20in%20leading%20a%20GENTRICKS%20campus%20chapter%20or%20organizing%20local%20meetups.%0A%0AName%3A%0ACollege%20%2F%20City%3A%0AYear%20%26%20Branch%3A%0AWhy%20I%20want%20to%20lead%3A%0A%0AThank%20you!',
    isEmail: true,
    contactNote: 'Want to lead a campus chapter or host meetups? Inquire at',
  },
];

const profileCards = [
  {
    name: 'Builders',
    icon: Hammer,
    who: 'Engineers building web apps, AI systems, and open-source tools.',
    what: 'Ship functional software, join weekend hackathons, and review code with peers.',
    get: 'Flagship hackathon entry, squad matching, and direct feedback from senior developers.',
    cta: 'Start Building',
    flow: ['LEARN', 'BUILD', 'COLLABORATE', 'SHOWCASE'],
  },
  {
    name: 'Creators',
    icon: PenTool,
    who: 'Product designers, UI/UX specialists, and technical storytellers.',
    what: 'Design production interfaces, publish interactive case studies, and demo creative tech.',
    get: 'Design sprint challenges, product showcase features, and co-builder squads.',
    cta: 'Start Creating',
    flow: ['LEARN', 'CREATE', 'COLLABORATE', 'SHOWCASE'],
  },
  {
    name: 'Students',
    icon: Lightbulb,
    who: 'College students and early programmers looking to build real-world proof of work.',
    what: 'Master production stacks, compete in inter-college hackathons, and publish live repos.',
    get: 'Skill sprints, campus chapter leadership, and direct recommendations to partner companies.',
    cta: 'Start Learning',
    flow: ['LEARN', 'BUILD', 'OPPORTUNITIES', 'LEAD'],
  },
  {
    name: 'Entrepreneurs',
    icon: Rocket,
    who: 'Early-stage founders turning hackathon prototypes into active products.',
    what: 'Validate system architecture, recruit student engineering talent, and run early user trials.',
    get: 'Technical mentor office hours, prototype demo days, and early launch support.',
    cta: 'Start Launching',
    flow: ['OPPORTUNITIES', 'LAUNCH', 'LEAD', 'COLLABORATE'],
  },
] as const;

export function Homepage() {
  const [joinForm, setJoinForm] = useState({ full_name: '', email: '', phone: '', city: '', role: '', interests: '', consent: false });
  const [joinStatus, setJoinStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [activeStep, setActiveStep] = useState(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const setSectionRef = (index: number) => (el: HTMLElement | null): void => {
    sectionRefs.current[index] = el;
  };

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

  return (
    <>
      <section className="hero" aria-labelledby="hero-title" ref={setSectionRef(0)}>
        <div className="site-container hero-grid">
          <div className="hero-copy reveal reveal-fade-up">
            <p className="eyebrow hero-eyebrow"><span aria-hidden="true" /> Student tech community across India</p>
            <h1 id="hero-title">Where Builders Connect, Create &amp; Lead</h1>
            <p className="hero-description reveal reveal-fade-up reveal-delay-1">Gentricks is a student tech community across India. We run hackathons, workshops and webinars where you learn a skill, build a project, and show it to people who can help you grow.</p>
            <div className="hero-actions reveal reveal-fade-up reveal-delay-2">
              <a href="#join" className="button button-primary button-interactive">Join the Community</a>
              <a href="#events" className="button button-secondary button-interactive">See Events</a>
            </div>
          </div>
          <figure className="hero-visual hero-image-visual reveal reveal-slide-right reveal-delay-2">
            <img src="/gentricks-signal-v1.png" alt="GENTRICKS community and builders collaborating." width="1600" height="1067" fetchPriority="high" />
          </figure>
        </div>
      </section>

      {/* 01 / OUR STORY */}
      <section id="our-story" className="our-story-section section-space" aria-labelledby="story-title" ref={setSectionRef(1)}>
        <div className="site-container">
          <div className="our-story-grid">
            <div className="our-story-lead reveal reveal-slide-left">
              <p className="eyebrow"><span aria-hidden="true" /> 01 / OUR STORY</p>
              <h2 id="story-title">Why we started Gentricks</h2>
              <p className="story-intro-text">
                We started Gentricks because talent is not the problem. Students have ideas, but they don&apos;t get the right skills, teammates, or opportunities to build them.
              </p>
              <p className="story-detail-text">
                So we built a community where you don&apos;t just attend sessions. You build something, get feedback, and meet other builders doing the same.
              </p>
              <p className="story-detail-text">
                We co-organised AGENTIC X 2.0 at Woxsen University, Hyderabad, on 8-9 Dec 2026. That is the kind of work we want to do across India.
              </p>
            </div>

            <div className="story-cards-col" aria-label="Our story highlight">
              <article className="story-timeline-card interactive-card reveal reveal-slide-right reveal-delay-1">
                <div className="story-card-header">
                  <span className="story-card-tag"><span aria-hidden="true" /> Event</span>
                  <span className="story-card-step">01</span>
                </div>
                <h3>AGENTIC X 2.0</h3>
                <p>
                  We co-organised AGENTIC X 2.0 at Woxsen University, Hyderabad, on 8-9 Dec 2026. That is the kind of work we want to do across India.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section id="what-we-do" className="what-we-do-section section-space" aria-labelledby="what-we-do-title" ref={setSectionRef(2)}>
        <div className="site-container">
          <div className="section-lead reveal reveal-fade-up">
            <p className="eyebrow"><span aria-hidden="true" /> 02 / WHAT WE DO</p>
            <h2 id="what-we-do-title">What we do</h2>
          </div>

          <div className="what-we-do-grid reveal reveal-fade-up reveal-delay-1">
            <article className="what-we-do-card">
              <div className="what-we-do-card-top">
                <Hammer size={22} strokeWidth={1.8} className="what-we-do-icon" aria-hidden="true" />
                <span className="what-we-do-number">01</span>
              </div>
              <h3>Hackathons</h3>
              <p>Build in a team, ship a demo, get judged on what you made.</p>
            </article>

            <article className="what-we-do-card">
              <div className="what-we-do-card-top">
                <Lightbulb size={22} strokeWidth={1.8} className="what-we-do-icon" aria-hidden="true" />
                <span className="what-we-do-number">02</span>
              </div>
              <h3>Workshops and webinars</h3>
              <p>Short, practical sessions. Learn by doing, not by watching slides for hours.</p>
            </article>

            <article className="what-we-do-card">
              <div className="what-we-do-card-top">
                <Users size={22} strokeWidth={1.8} className="what-we-do-icon" aria-hidden="true" />
                <span className="what-we-do-number">03</span>
              </div>
              <h3>Community</h3>
              <p>Find teammates, ask doubts, share your project, get opportunities.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Skill Sprints */}
      <section id="ecosystem-flow" className="section-space" aria-labelledby="flow-title" ref={setSectionRef(3)}>
        <div className="site-container">
          <div className="section-lead reveal reveal-fade-up">
            <p className="eyebrow"><span aria-hidden="true" /> 03 / SKILL SPRINTS</p>
            <h2 id="flow-title">Skill Sprints</h2>
            <p className="section-copy">Learn one skill at a time. AI tools, building products, preparing for hackathons — small sessions, hands-on work, clear output at the end.</p>
          </div>

          <div className="ecosystem-flow-wrapper reveal reveal-fade-up reveal-delay-1">
            <div className="flow-steps" role="tablist" aria-label="Ecosystem journey steps">
              {ecosystemSteps.map((step, index) => (
                <button
                  key={step.id}
                  role="tab"
                  aria-selected={activeStep === index}
                  aria-controls={`flow-panel-${step.id}`}
                  id={`flow-tab-${step.id}`}
                  className={`flow-step ${activeStep === index ? 'is-active' : ''}`}
                  onClick={() => setActiveStep(index)}
                  onMouseEnter={() => setActiveStep(index)}
                >
                  <span className="flow-step-icon">
                    <step.icon size={18} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="flow-step-label">{step.label}</span>
                </button>
              ))}
            </div>

            <div className="flow-panels" role="tabpanel" aria-labelledby={`flow-tab-${ecosystemSteps[activeStep].id}`}>
              <div id={`flow-panel-${ecosystemSteps[activeStep].id}`} className="flow-panel reveal reveal-fade-up">
                <span style={{
                  fontFamily: 'var(--mono)',
                  fontSize: '0.72rem',
                  color: 'var(--yellow)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  fontWeight: 600,
                  display: 'inline-block',
                  marginBottom: '10px'
                }}>
                  {ecosystemSteps[activeStep].tag}
                </span>
                <h3 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.85rem)', marginBottom: '12px', color: 'var(--paper)' }}>
                  {ecosystemSteps[activeStep].title}
                </h3>
                <p style={{ maxWidth: '680px', margin: '0 auto 24px', color: 'var(--muted)', fontSize: '0.98rem', lineHeight: 1.65 }}>
                  {ecosystemSteps[activeStep].description}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                  <a
                    href={ecosystemSteps[activeStep].actionHref}
                    target={ecosystemSteps[activeStep].actionHref.startsWith('http') ? '_blank' : undefined}
                    rel={ecosystemSteps[activeStep].actionHref.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="button button-primary button-interactive"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                  >
                    {ecosystemSteps[activeStep].isEmail && <Mail size={16} aria-hidden="true" />}
                    <span>{ecosystemSteps[activeStep].actionLabel}</span>
                  </a>
                  {ecosystemSteps[activeStep].contactNote && (
                    <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--muted)', textAlign: 'center' }}>
                      {ecosystemSteps[activeStep].contactNote}{' '}
                      <a
                        href="mailto:collab@gentricks.in"
                        style={{ color: 'var(--yellow)', textDecoration: 'underline', fontWeight: 600 }}
                      >
                        collab@gentricks.in
                      </a>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="join" className="join-section" aria-labelledby="join-title" ref={setSectionRef(4)}>
        <div className="site-container join-card">
          <div className="join-card-copy reveal reveal-slide-left">
            <h2 id="join-title">Bring an idea. Or bring curiosity. We&apos;ll help you build the rest.</h2>
            <div style={{ marginTop: '24px' }}>
              <p style={{ fontSize: '0.88rem', color: '#3a3a34', margin: '0 0 10px', fontWeight: 500 }}>
                Want to connect with builders right away?
              </p>
              <a
                href="https://chat.whatsapp.com/F6F4Z2NukhG52S7xP9on9J"
                target="_blank"
                rel="noreferrer"
                className="button button-dark button-interactive"
                style={{ display: 'inline-flex', alignItems: 'center', fontSize: '0.86rem' }}
              >
                Join WhatsApp Community
              </a>
            </div>
          </div>
          {joinStatus === 'success' ? (
            <div className="join-success reveal reveal-fade-up" role="status">
              <strong>You're on the list.</strong>
              <span>We'll keep you close to what comes next.</span>
              <div style={{ marginTop: '20px' }}>
                <a
                  href="https://chat.whatsapp.com/F6F4Z2NukhG52S7xP9on9J"
                  target="_blank"
                  rel="noreferrer"
                  className="button button-dark"
                  style={{ display: 'inline-flex', alignItems: 'center' }}
                >
                  Join WhatsApp Community
                </a>
              </div>
            </div>
          ) : (
            <form className="join-form reveal reveal-slide-right" onSubmit={handleJoinSubmit}>
              <div className="join-form-grid">
                <label><span>Full name</span><input required value={joinForm.full_name} onChange={(event) => setJoinForm({ ...joinForm, full_name: event.target.value })} /></label>
                <label><span>Email</span><input required type="email" value={joinForm.email} onChange={(event) => setJoinForm({ ...joinForm, email: event.target.value })} /></label>
                <label><span>Phone number</span><input required type="tel" placeholder="+91 ..." value={joinForm.phone} onChange={(event) => setJoinForm({ ...joinForm, phone: event.target.value })} /></label>
                <label><span>City</span><input required value={joinForm.city} onChange={(event) => setJoinForm({ ...joinForm, city: event.target.value })} /></label>
                <label><span>I am a</span><select required value={joinForm.role} onChange={(event) => setJoinForm({ ...joinForm, role: event.target.value })}><option value="">Choose one</option><option>Builder</option><option>Creator</option><option>Student</option><option>Entrepreneur</option></select></label>
                <label><span>Interested in</span><select required value={joinForm.interests} onChange={(event) => setJoinForm({ ...joinForm, interests: event.target.value })}><option value="">Choose an area</option><option>Events and workshops</option><option>Hackathons and projects</option><option>Opportunities</option><option>Startup ecosystem</option></select></label>
              </div>
              <label className="join-consent">
                <input
                  required
                  type="checkbox"
                  checked={joinForm.consent}
                  onChange={(event) => setJoinForm({ ...joinForm, consent: event.target.checked })}
                />
                <span>
                  I consent to GENTRICKS processing my personal data in accordance with the{' '}
                  <a href="#privacy-policy" className="consent-link">
                    Privacy Policy
                  </a>{' '}
                  for community updates, programs, and opportunities.
                </span>
              </label>
              <button type="submit" className="button button-dark button-interactive" disabled={joinStatus === 'submitting'}>{joinStatus === 'submitting' ? 'Saving...' : 'Join Gentricks'}</button>
              {joinStatus === 'error' && <small className="join-error">We couldn't save your response yet. Please try again.</small>}
            </form>
          )}
        </div>
      </section>
    </>
  );
}