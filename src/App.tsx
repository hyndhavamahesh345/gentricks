import { useEffect, useState } from 'react';
import { Footer } from './components/common/Footer';
import { Header } from './components/common/Header';
import { EventDetail } from './components/EventDetail';
import { Homepage } from './components/Homepage';
import { DataPrivacyPortal } from './components/legal/DataPrivacyPortal';
import { PrivacyPolicy } from './components/legal/PrivacyPolicy';
import { TermsAndConditions } from './components/legal/TermsAndConditions';
import { SectionPage, type SectionPageName } from './components/SectionPage';
import { findEvent } from './data/ecosystem';
import { useReveal } from './lib/motion';

type StaticRoute = SectionPageName | 'privacy-policy' | 'terms' | 'privacy-requests' | 'grievance';
type Route = { page: 'home' } | { page: StaticRoute } | { page: 'event'; id: string };

const sectionPages: SectionPageName[] = ['ecosystem', 'events', 'opportunities'];
const legalPages: StaticRoute[] = ['privacy-policy', 'terms', 'privacy-requests', 'grievance'];
const homeAnchors = ['join', 'our-story', 'story', 'community', 'top', ''];

const routeMeta: Record<StaticRoute | 'home', { title: string; description: string }> = {
  home: {
    title: 'GENTRICKS | Where Builders Connect, Create & Lead',
    description: 'Gentricks is a student tech community across India. We run hackathons, workshops and webinars where you learn a skill, build a project, and show it to people who can help you grow.',
  },
  ecosystem: {
    title: 'Tracks | GENTRICKS',
    description: 'Pick your track at Gentricks: builders, creators, students and entrepreneurs across India.',
  },
  events: {
    title: 'Events & Hackathons | GENTRICKS',
    description: 'Gentricks hackathons, workshops and meetups, online and across India.',
  },
  opportunities: {
    title: 'Internships | GENTRICKS',
    description: 'Developer, Gen AI and design internships with Gentricks and partner teams.',
  },
  'privacy-policy': {
    title: 'Privacy Policy | GENTRICKS',
    description: 'GENTRICKS Privacy Policy and DPDP Act 2023 compliance notice.',
  },
  terms: {
    title: 'Terms & Conditions | GENTRICKS',
    description: 'Platform usage terms and community guidelines for the GENTRICKS ecosystem.',
  },
  'privacy-requests': {
    title: 'Manage Your Data & Privacy | GENTRICKS',
    description: 'Exercise your Data Principal rights under the DPDP Act 2023 with GENTRICKS.',
  },
  grievance: {
    title: 'Privacy Grievance Redressal | GENTRICKS',
    description: 'Submit a data protection grievance under Section 13 of the DPDP Act 2023.',
  },
};

function readHash(): string {
  return window.location.hash.replace(/^#/, '').split('?')[0];
}

function readRoute(): Route {
  const value = readHash();
  if (value === 'programs') return { page: 'events' };
  if (value.startsWith('events/')) {
    const id = value.slice('events/'.length);
    if (findEvent(id)) return { page: 'event', id };
    return { page: 'events' };
  }
  if (sectionPages.includes(value as SectionPageName)) return { page: value as SectionPageName };
  if (legalPages.includes(value as StaticRoute)) return { page: value as StaticRoute };
  return { page: 'home' };
}

function routeKey(route: Route) {
  return route.page === 'event' ? `event:${route.id}` : route.page;
}

function App() {
  const [route, setRoute] = useState<Route>(readRoute);
  const key = routeKey(route);

  useEffect(() => {
    let previousKey = routeKey(readRoute());

    const scrollForHash = (pageChanged: boolean) => {
      const target = readHash();
      const anchorId = target === 'story' ? 'our-story' : target === 'community' ? 'join' : target;
      const isHomeAnchor = homeAnchors.includes(target) && target !== '' && target !== 'top';

      if (isHomeAnchor) {
        const go = () => document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        requestAnimationFrame(() => {
          go();
          window.setTimeout(go, 80);
        });
        return;
      }
      if (pageChanged || !target || target === 'top') {
        window.scrollTo({ top: 0, behavior: pageChanged ? 'auto' : 'smooth' });
      }
    };

    const onHash = () => {
      const next = readRoute();
      const nextKey = routeKey(next);
      const changed = nextKey !== previousKey;
      previousKey = nextKey;
      setRoute(next);
      scrollForHash(changed);
    };

    scrollForHash(false);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    let title: string;
    let description: string;
    if (route.page === 'event') {
      const event = findEvent(route.id);
      title = `${event?.title ?? 'Event'} | GENTRICKS`;
      description = event?.tagline ?? routeMeta.events.description;
    } else {
      ({ title, description } = routeMeta[route.page]);
    }
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  useReveal(key);

  const renderContent = () => {
    switch (route.page) {
      case 'privacy-policy':
        return <PrivacyPolicy />;
      case 'terms':
        return <TermsAndConditions />;
      case 'privacy-requests':
      case 'grievance':
        return <DataPrivacyPortal />;
      case 'event':
        return <EventDetail id={route.id} />;
      case 'ecosystem':
      case 'events':
      case 'opportunities':
        return <SectionPage page={route.page} />;
      default:
        return <Homepage />;
    }
  };

  return (
    <div className="site-shell">
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          // Hash routing: don't let the skip link change the route.
          event.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Skip to content
      </a>
      <Header />
      <main id="top">
        <div id="main" className="page-enter" key={key} tabIndex={-1}>
          {renderContent()}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
