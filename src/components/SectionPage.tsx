import { ArrowUpRight, Trophy } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  ADD_EVENT_MAILTO,
  buildWhatsAppApplyUrl,
  COLLAB_EMAIL,
  ecosystemData,
  eventStatus,
  mailto,
  tracks,
  WHATSAPP_COMMUNITY_URL,
  type EventRecord,
} from '../data/ecosystem';
import { trackPointer } from '../lib/motion';
import { getEvents } from '../services/firebase';
import { CountdownDisplay } from './common/CountdownDisplay';

export type SectionPageName = 'ecosystem' | 'events' | 'opportunities';

function PageHead({ title, copy, children }: { title: string; copy: string; children?: React.ReactNode }) {
  return (
    <section className="page-head">
      <div className="page-head-glow" aria-hidden="true" />
      <div className="wrap">
        <h1 className="page-title">{title}</h1>
        <p className="page-lede">{copy}</p>
        {children}
      </div>
    </section>
  );
}

export function SectionPage({ page }: { page: SectionPageName }) {
  if (page === 'events') return <EventsPage />;
  if (page === 'opportunities') return <OpportunitiesPage />;
  return <TracksPage />;
}

function TracksPage() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const track = tracks[active];

  const onKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = tracks.length - 1;
    let next = active;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = active === last ? 0 : active + 1;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = active === 0 ? last : active - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <PageHead title="Pick your track" copy="Whether you write code, design interfaces or want to start something, there's a way in." />
      <section className="section section-tight">
        <div className="wrap tracks" data-reveal>
          <div className="track-list" role="tablist" aria-label="Tracks" aria-orientation="vertical">
            {tracks.map((item, index) => (
              <button
                key={item.name}
                ref={(el) => { tabRefs.current[index] = el; }}
                type="button"
                role="tab"
                id={`track-tab-${index}`}
                aria-selected={index === active}
                aria-controls="track-panel"
                tabIndex={index === active ? 0 : -1}
                className={'track-tab' + (index === active ? ' is-active' : '')}
                onClick={() => setActive(index)}
                onKeyDown={onKey}
              >
                <strong>{item.name}</strong>
                <span>{item.summary}</span>
              </button>
            ))}
          </div>

          <div id="track-panel" role="tabpanel" aria-labelledby={`track-tab-${active}`} className="track-panel" key={track.name}>
            <div className="track-photo">
              <img src={track.photo} alt={track.photoAlt} width="1200" height="800" decoding="async" />
              <span className="track-photo-name">{track.name}</span>
            </div>
            <dl className="track-detail">
              <div><dt>Who it&apos;s for</dt><dd>{track.who}</dd></div>
              <div><dt>What you do</dt><dd>{track.what}</dd></div>
              <div><dt>What you get</dt><dd>{track.get}</dd></div>
            </dl>
            <div className="actions">
              <a href="#join" className="btn btn-primary">Join as one of the {track.name.toLowerCase()}</a>
              <a href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noreferrer" className="btn btn-ghost">WhatsApp community</a>
            </div>
            <p className="credit">Photo: Pexels</p>
          </div>
        </div>
      </section>
    </>
  );
}

type Filter = 'all' | 'hackathon' | 'workshop' | 'meetup';
const filterLabels: Record<Filter, string> = { all: 'All', hackathon: 'Hackathons', workshop: 'Workshops', meetup: 'Meetups' };
const formatLabels: Record<EventRecord['format'], string> = { 'in-person': 'In person', online: 'Online', hybrid: 'Hybrid' };

function EventsPage() {
  const [eventsList, setEventsList] = useState<EventRecord[]>(ecosystemData.events);
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => {
    let isMounted = true;
    getEvents().then((remoteEvents) => {
      if (isMounted && remoteEvents.length > 0) setEventsList(remoteEvents as EventRecord[]);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const visible = eventsList.filter((event) => filter === 'all' || event.category === filter);
  const upcoming = visible.filter((event) => eventStatus(event) !== 'past');
  const past = visible.filter((event) => eventStatus(event) === 'past');

  return (
    <>
      <PageHead title="Events" copy="Hackathons, workshops and meetups, online and across India.">
        <div className="filters" role="group" aria-label="Filter events">
          {(Object.keys(filterLabels) as Filter[]).map((key) => (
            <button key={key} type="button" className="chip-btn" aria-pressed={filter === key} onClick={() => setFilter(key)}>
              {filterLabels[key]}
            </button>
          ))}
        </div>
      </PageHead>

      <section className="section section-tight">
        <div className="wrap">
          <h2 className="list-heading">Coming up</h2>
          {upcoming.length > 0 ? (
            <div className="event-list">{upcoming.map((event) => <EventCard key={event.id} event={event} />)}</div>
          ) : (
            <p className="empty">Nothing scheduled in this category yet. Join the community to hear first when something opens.</p>
          )}

          {past.length > 0 && (
            <>
              <h2 className="list-heading">Past</h2>
              <div className="event-list">{past.map((event) => <EventCard key={event.id} event={event} />)}</div>
            </>
          )}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="cta-panel glass" data-reveal>
            <div>
              <h2>Running an event?</h2>
              <p>If you&apos;re hosting a hackathon, workshop or meetup for students, send us the details. We&apos;ll list it here and share it with the community.</p>
            </div>
            <div className="actions">
              <a href={ADD_EVENT_MAILTO} className="btn btn-primary">Email us your event</a>
              <a href={mailto('Partnering with Gentricks')} className="btn btn-ghost">Partner or sponsor</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function EventCard({ event }: { event: EventRecord }) {
  const status = eventStatus(event);
  const isPast = status === 'past';
  const hasDetail = Boolean(event.overview || event.timeline);

  return (
    <article className={'event-card spot' + (isPast ? ' is-past' : '')} onPointerMove={trackPointer} data-reveal>
      <div className="event-card-main">
        <p className={'tag' + (isPast ? '' : ' tag-live')}>
          {!isPast && <span className="live-dot" aria-hidden="true" />}
          {isPast ? 'Finished' : status === 'ongoing' ? 'Happening now' : 'Registrations open'}
        </p>
        <h3>{hasDetail ? <a href={`#events/${event.id}`} className="stretched">{event.title}</a> : event.title}</h3>
        {(event.tagline || event.description) && <p className="event-card-copy">{event.tagline ?? event.description}</p>}
        {isPast && event.winners?.some((w) => w.place === '1st') && (
          <p className="event-card-winner">
            <Trophy size={16} aria-hidden="true" />
            <span>Won by <strong>{event.winners.find((w) => w.place === '1st')!.team}</strong></span>
          </p>
        )}
        <dl className="facts">
          {event.dates && <div><dt>Date</dt><dd>{event.dates}</dd></div>}
          <div><dt>Format</dt><dd>{formatLabels[event.format] ?? event.format}</dd></div>
          {event.venue && event.format !== 'online' && <div><dt>Where</dt><dd>{event.venue}</dd></div>}
          {event.teamSize && <div><dt>Teams</dt><dd>{event.teamSize}</dd></div>}
          {event.fee && <div><dt>Entry</dt><dd>{event.fee}</dd></div>}
        </dl>
      </div>
      <div className="event-card-side">
        {!isPast && <CountdownDisplay target={event.startsAt} size="sm" />}
        <div className="actions">
          {hasDetail && (
            <span className="btn btn-ghost btn-sm" aria-hidden="true">Details <ArrowUpRight size={15} /></span>
          )}
          {!isPast && event.link && (
            <a href={event.link} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm raise">Register</a>
          )}
        </div>
      </div>
    </article>
  );
}

function OpportunitiesPage() {
  const { opportunities } = ecosystemData;

  return (
    <>
      <PageHead
        title="Internships"
        copy={`Roles with Gentricks and partner teams. Applying opens WhatsApp with your message ready to send. ${opportunities.length} open now.`}
      />
      <section className="section section-tight">
        <div className="wrap">
          {opportunities.length > 0 ? (
            <div className="role-list">
              {opportunities.map((opp, i) => {
                const href = opp.link || buildWhatsAppApplyUrl(opp.title, opp.organization);
                return (
                  <article key={opp.id} className="role-card spot" onPointerMove={trackPointer} data-reveal style={{ '--d': `${i * 80}ms` } as React.CSSProperties}>
                    <div>
                      <p className="tag tag-live"><span className="live-dot" aria-hidden="true" />{opp.deadline}</p>
                      <h3>{opp.title}</h3>
                      {opp.description && <p className="role-copy">{opp.description}</p>}
                    </div>
                    <dl className="facts">
                      {opp.organization && <div><dt>With</dt><dd>{opp.organization}</dd></div>}
                      {opp.mode && <div><dt>Mode</dt><dd>{opp.mode}</dd></div>}
                      {opp.duration && <div><dt>Length</dt><dd>{opp.duration}</dd></div>}
                      {opp.stipend && <div><dt>Stipend</dt><dd>{opp.stipend}</dd></div>}
                    </dl>
                    <a href={href} target="_blank" rel="noreferrer" className="btn btn-primary">Apply on WhatsApp</a>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="empty">No internships are open right now. Join the community and we&apos;ll tell you when one opens.</p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="cta-panel glass" data-reveal>
            <div>
              <h2>Hiring interns?</h2>
              <p>Send us the role, duration, stipend and how to apply. We&apos;ll share it with students who have built things.</p>
            </div>
            <div className="actions">
              <a href={mailto('Post an internship on Gentricks')} className="btn btn-primary">Email {COLLAB_EMAIL}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
