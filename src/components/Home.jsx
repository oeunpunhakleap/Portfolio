import { FiArrowDown, FiMail, FiMapPin } from 'react-icons/fi';
import { useEffect, useRef } from 'react';
import horizon from './animated-horizon.svg';
import orbit from './animated-orbit.svg';

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/oeunpunhakleap',
    svg: (
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    )
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/punhakleap-oeun-561868370/',
    svg: (
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    )
  },
  {
    label: 'Telegram',
    href: 'https://t.me/Punhakleap',
    svg: (
      <path d="M9.417 15.181l-.397 5.584c.568 0 .814-.244 1.109-.537l2.663-2.545 5.518 4.041c1.012.564 1.725.267 1.998-.931l3.622-16.972.001-.001c.321-1.496-.541-2.081-1.527-1.714l-21.29 8.154c-1.453.564-1.431 1.374-.247 1.741l5.443 1.693 12.642-7.91c.595-.394 1.136-.176.69.218l-10.225 9.179z" />
    )
  },
  {
    label: 'Email',
    href: 'mailto:oeunpunhakleap12@gmail.com',
    svg: (
      <path d="M0 3v18h24v-18h-24zm21.518 2l-9.518 7.713-9.518-7.713h19.036zm-19.518 14v-11.817l10 8.104 10-8.104v11.817h-20z" />
    )
  }
];


// Both illustrations are bundled local SVGs. Pause their native timelines for reduced motion.
function Artwork({source, name}) {
  const ref = useRef(null);
  useEffect(() => {
    const art = ref.current;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      const svg = art.contentDocument?.documentElement;
      if (motion.matches) svg?.pauseAnimations?.();
      else svg?.unpauseAnimations?.();
    };
    art.addEventListener('load', sync);
    sync();
    motion.addEventListener('change', sync);
    return () => {
      art.removeEventListener('load', sync);
      motion.removeEventListener('change', sync);
    };
  }, []);
  return <object className={name} ref={ref} aria-hidden="true" tabIndex={-1} type="image/svg+xml" data={source}/>;
}

export default function Home() {
  return <>
    <section id="home">
      <Artwork source={horizon} name="landscape"/>
      <div className="stars" aria-hidden="true">
        {Array.from({length:105}, (_,i)=><i key={i} style={{left:(i*61.803)%100+'%',top:(i*i*1.735)%99+'%',animationDelay:-i*.41+'s'}}/>)}
      </div>
      <div className="intro">
        <p className="caption">✦ &nbsp; Hello, I’m &nbsp; ✦</p>
        <h1>Punhakleap Oeun<span>.</span></h1>
        <p className="role">IT student &nbsp; / &nbsp; Web developer</p>
        <div className="actions">
          <a href="#experience2">View projects <FiArrowDown/></a>
          <a href="mailto:oeunpunhakleap12@gmail.com"><FiMail/> Contact me</a>
        </div>
      </div>
    </section>
    <section id="about" className="wrap">
      <div>
        <p className="caption"><FiMapPin/> Phnom Penh, Cambodia</p>
        <h2>About me<span>.</span></h2>
        <p>I’m Leap, an IT student who builds web apps, games, and learning tools. I like turning something I’m curious about into something people can try.</p>
        <p>When I’m studying Japanese, that might mean building a flashcard app. When I’m making a game, I can spend an afternoon getting a character’s movement just right.</p>
        <div className="socials">
          {SOCIAL_LINKS.map(({href,label,svg})=><a href={href} key={label}><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{svg}</svg>{label}</a>)}
        </div>
      </div>
      <Artwork source={orbit} name="astronaut"/>
    </section>
  </>;
}
