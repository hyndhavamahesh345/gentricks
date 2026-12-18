import { ArrowLeft, ArrowUpRight, Award, Plus, Trophy } from 'lucide-react';
import { eventActionLabel, eventStatus, findEvent, mailto, SAMPLE_WINNERS, statusLabels, type EventWinner } from '../data/ecosystem';
import { trackPointer } from '../lib/motion';
import { CountdownDisplay } from './common/CountdownDisplay';

const formatLabels = { 'in-person': 'In person', online: 'Online', hybrid: 'Hybrid' } as const;

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function EventDetail({ id }: { id: string }) {
  const event = findEvent(id);
  if (!event) return null;

  const status = eventStatus(event);
  const isPast = status === 'past';
  const isSamplePreview = window.location.hash.includes('preview-winners');
  const winners = event.winners?.length ? event.winners : isPast && isSamplePreview ? SAMPLE_WINNERS : undefined;

  // Finished events show Winners in place of the schedule.
  const showWinners = isPast || Boolean(winners);
  const showSchedule = !isPast && Boolean(event.timeline);

  const sections = [
    { id: 'ev-overview', label: 'Overview', show: Boolean(event.overview) },
    { id: 'ev-tracks', label: 'Tracks', show: Boolean(event.tracks) },
    { id: 'ev-winners', label: 'Winners', show: showWinners },
    { id: 'ev-schedule', label: 'Schedule', show: showSchedule },
    { id: 'ev-prizes', label: isPast ? 'What teams got' : 'Prizes', show: Boolean(event.prizes || event.recognition) },
    { id: 'ev-judging', label: 'Judging', show: Boolean(event.judging) },
    { id: 'ev-rules', label: 'Rules', show: Boolean(event.rules) },
    { id: 'ev-faq', label: 'FAQ', show: Boolean(event.faq) },
  ].filter((s) => s.show);

  return (
    <article className="event-page" aria-labelledby="event-title">
      <header className="event-hero">
        <div className="event-hero-glow" aria-hidden="true" />
        <div className="wrap event-hero-inner">
          <a href="#events" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> All events</a>
          <p className={'tag' + (isPast ? '' : ' tag-live')}>
            {!isPast && <span className="live-dot" aria-hidden="true" />}
            {statusLabels[status]}
            {event.role && <span className="tag-sep">Gentricks: {event.role.toLowerCase()}</span>}
          </p>
          <h1 id="event-title" className="event-title">{event.title}</h1>
          {event.tagline && <p className="event-lede">{event.tagline}</p>}

          <div className="event-hero-row">
            <dl className="facts facts-lg">
              {event.dates && <div><dt>Date</dt><dd>{event.dates}</dd></div>}
              <div><dt>Format</dt><dd>{formatLabels[event.format]}</dd></div>
              {event.venue && <div><dt>Where</dt><dd>{event.venue}</dd></div>}
              {event.teamSize && <div><dt>Teams</dt><dd>{event.teamSize}</dd></div>}
              {event.fee && <div><dt>Entry</dt><dd>{event.fee}</dd></div>}
            </dl>
            {!isPast && <CountdownDisplay target={event.startsAt} size="lg" />}
          </div>

          <div className="actions">
            {!isPast && event.link && (
              <a href={event.link} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg">{eventActionLabel(event)}</a>
            )}
            {isPast && event.link && (
              <a href={event.link} target="_blank" rel="noreferrer" className="btn btn-ghost btn-lg">Official event page <ArrowUpRight size={16} aria-hidden="true" /></a>
            )}
            <a href={mailto(`Question about ${event.title}`)} className="btn btn-ghost btn-lg">Ask a question</a>
          </div>

          {event.partners && (
            <div className="event-partners">
              {event.partners.map((group) => (
                <p key={group.label}><span>{group.label}</span> {group.names.join(', ')}</p>
              ))}
            </div>
          )}
        </div>
      </header>

      {sections.length > 1 && (
        <nav className="event-subnav" aria-label="On this page">
          <div className="wrap event-subnav-inner">
            {sections.map((s) => (
              <button key={s.id} type="button" onClick={() => scrollToSection(s.id)}>{s.label}</button>
            ))}
            {!isPast && event.link && (
              <a href={event.link} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm event-subnav-cta">{status === 'ongoing' ? 'Event site' : 'Register'}</a>
            )}
          </div>
        </nav>
      )}

      {event.overview && (
        <section id="ev-overview" className="section event-section">
          <div className="wrap split">
            <h2 className="section-title" data-reveal>Overview</h2>
            <div data-reveal>
              {event.overview.map((para, i) => (
                <p key={i} className={i === 0 ? 'prose-lead' : 'prose'}>{para}</p>
              ))}
              {event.audience && (
                <ul className="audience">
                  {event.audience.map((a) => (
                    <li key={a.title}><strong>{a.title}</strong><span>{a.copy}</span></li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      {event.tracks && (
        <section id="ev-tracks" className="section event-section">
          <div className="wrap">
            <header className="section-head" data-reveal>
              <h2 className="section-title">{isPast ? 'The tracks' : 'Pick your track'}</h2>
            </header>
            <div className="track-cards">
              {event.tracks.map((track, i) => (
                <article key={track.name} className="track-card spot" onPointerMove={trackPointer} data-reveal style={{ '--d': `${i * 90}ms` } as React.CSSProperties}>
                  <span className="track-card-label">{track.label}</span>
                  <h3>{track.name}</h3>
                  <p>{track.copy}</p>
                  {track.tags && (
                    <ul className="chips">{track.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {showWinners && <Winners winners={winners} isSample={!event.winners?.length && Boolean(winners)} />}

      {showSchedule && event.timeline && (
        <section id="ev-schedule" className="section event-section">
          <div className="wrap split">
            <h2 className="section-title" data-reveal>Schedule</h2>
            <ol className={'timeline' + (isPast ? ' timeline-done' : '')}>
              {event.timeline.map((stepItem, i) => (
                <li key={stepItem.title} data-reveal style={{ '--d': `${i * 90}ms` } as React.CSSProperties} className={!isPast && i === 0 ? 'is-current' : undefined}>
                  <span className="timeline-dot" aria-hidden="true" />
                  {stepItem.when && <span className="timeline-when">{stepItem.when}</span>}
                  <h3>{stepItem.title}</h3>
                  <p>{stepItem.copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {(event.prizes || event.recognition) && (
        <section id="ev-prizes" className="section event-section">
          <div className="wrap">
            <header className="section-head" data-reveal>
              <h2 className="section-title">{isPast ? 'What teams got' : 'Prizes and certificates'}</h2>
            </header>
            {event.prizes && (
              <ol className="podium">
                {event.prizes.map((prize, i) => (
                  <li key={prize.place} className={'podium-card spot' + (i === 0 ? ' is-first' : '')} onPointerMove={trackPointer} data-reveal style={{ '--d': `${i * 90}ms` } as React.CSSProperties}>
                    <span className="podium-place">{prize.place}</span>
                    <h3>{prize.title}</h3>
                    <p>{prize.copy}</p>
                  </li>
                ))}
              </ol>
            )}
            {event.recognition && (
              <ul className="recognition">
                {event.recognition.map((r) => (
                  <li key={r.title} data-reveal><strong>{r.title}</strong>{r.copy && <span>{r.copy}</span>}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {event.judging && (
        <section id="ev-judging" className="section event-section">
          <div className="wrap split">
            <h2 className="section-title" data-reveal>How projects were judged</h2>
            <ul className="weights">
              {event.judging.map((c, i) => (
                <li key={c.label} data-reveal style={{ '--d': `${i * 90}ms`, '--w': c.weight } as React.CSSProperties}>
                  <div className="weight-head"><strong>{c.label}</strong><span>{c.weight}%</span></div>
                  <div className="weight-bar" aria-hidden="true"><span /></div>
                  <p>{c.copy}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {event.rules && (
        <section id="ev-rules" className="section event-section">
          <div className="wrap">
            <header className="section-head" data-reveal>
              <h2 className="section-title">Rules</h2>
            </header>
            <ol className="rules">
              {event.rules.map((rule, i) => (
                <li key={rule.title} data-reveal style={{ '--d': `${(i % 3) * 70}ms` } as React.CSSProperties}>
                  <h3>{rule.title}</h3>
                  <p>{rule.copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {event.faq && (
        <section id="ev-faq" className="section event-section">
          <div className="wrap split">
            <h2 className="section-title" data-reveal>Questions</h2>
            <div className="faq" data-reveal>
              {event.faq.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}<Plus size={18} aria-hidden="true" /></summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section event-cta">
        <div className="wrap">
          <div className="event-cta-panel glass" data-reveal>
            {isPast ? (
              <>
                <h2>Want the next one in your city?</h2>
                <p>We&apos;re bringing events like this to more campuses. Join the community to hear first, or email us to host one.</p>
                <div className="actions">
                  <a href="#join" className="btn btn-primary btn-lg">Join the community</a>
                  <a href={mailto('Host a Gentricks event')} className="btn btn-ghost btn-lg">Host with us</a>
                </div>
              </>
            ) : (
              <>
                <h2>{status === 'ongoing' ? 'It’s happening now.' : `Ready to build on ${event.dates}?`}</h2>
                <CountdownDisplay target={event.startsAt} size="md" />
                <div className="actions">
                  {event.link && <a href={event.link} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg">{eventActionLabel(event)}</a>}
                  <a href="#events" className="btn btn-ghost btn-lg">See other events</a>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}

const podiumPlaces = ['1st', '2nd', '3rd'];

/** Slots shown before results are added: the three podium places plus the sponsor award. */
const pendingSlots: EventWinner[] = [
  ...podiumPlaces.map((place) => ({ place, team: 'To be announced', project: '' })),
  { place: 'Best use of Graphify', team: 'To be announced', project: '' },
];

function Winners({ winners = [], isSample }: { winners?: EventWinner[]; isSample: boolean }) {
  const isPending = winners.length === 0;
  if (isPending) winners = pendingSlots;

  // Group by place so ties (e.g. two 3rd-place teams) share one podium card.
  const podium = podiumPlaces
    .map((place) => ({ place, teams: winners.filter((w) => w.place === place) }))
    .filter((p) => p.teams.length > 0);
  const awards = winners.filter((w) => !podiumPlaces.includes(w.place));

  return (
    <section id="ev-winners" className={'section event-section winners-section' + (isPending ? ' is-pending' : '')}>
      <div className="winners-glow" aria-hidden="true" />
      <div className="wrap">
        <header className="section-head" data-reveal>
          <h2 className="section-title">Winners</h2>
          {isPending && <p className="section-intro">Three winning teams and the best use of Graphify. Results are being added.</p>}
          {isSample && (
            <p className="sample-note">Preview with sample data. Real results will replace these.</p>
          )}
        </header>

        {podium.length > 0 && (
          <ol className="winners-podium">
            {podium.map((p, i) => (
              <li
                key={p.place}
                data-place={p.place}
                className={'winner-card spot' + (p.place === '1st' ? ' is-first' : '') + (p.teams.length > 1 ? ' is-tie' : '')}
                onPointerMove={trackPointer}
                data-reveal
                style={{ '--d': `${[120, 0, 240][i]}ms` } as React.CSSProperties}
              >
                <div className="winner-top">
                  <span className="winner-place">{p.place}</span>
                  {p.place === '1st' && <Trophy size={28} aria-hidden="true" className="winner-trophy" />}
                  {p.teams.length > 1 && !isPending && <span className="tie-label">Joint winners</span>}
                </div>
                <div className="winner-teams">
                  {p.teams.map((w) => <WinnerBody key={w.team + w.place} winner={w} />)}
                </div>
              </li>
            ))}
          </ol>
        )}

        {awards.length > 0 && (
          <ul className="winners-awards">
            {awards.map((w) => (
              <li key={w.place + w.team} className="award-card spot" onPointerMove={trackPointer} data-reveal>
                <span className="award-label"><Award size={16} aria-hidden="true" />{w.place}</span>
                <WinnerBody winner={w} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function WinnerBody({ winner }: { winner: EventWinner }) {
  return (
    <div className="winner-body">
      <h3>{winner.team}</h3>
      {winner.project && <p className="winner-project">{winner.project}</p>}
      {winner.summary && <p className="winner-summary">{winner.summary}</p>}
      {(winner.track || winner.college) && (
        <p className="winner-meta">
          {winner.track && <span>{winner.track}</span>}
          {winner.college && <span>{winner.college}</span>}
        </p>
      )}
      {winner.members && winner.members.length > 0 && (
        <ul className="chips winner-members" aria-label="Team members">
          {winner.members.map((m) => <li key={m}>{m}</li>)}
        </ul>
      )}
      {winner.link && (
        <a href={winner.link} target="_blank" rel="noreferrer" className="link-arrow">See the project <ArrowUpRight size={16} aria-hidden="true" /></a>
      )}
    </div>
  );
}
