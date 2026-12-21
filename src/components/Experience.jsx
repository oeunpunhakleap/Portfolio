import { useState, useRef, useEffect } from 'react';
import { FiArrowUpRight, FiMaximize2, FiPlay, FiX } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import mochi from './mochi.png';
import fighters from './fighters.png';
import waste from './waste.png';
import './projects.css';
import './timeline.css';
import jeatNasImage from '../assets/Jeat-Nas.jpg';

// TIMELINE DATA
const TIMELINE_DATA = [
  {
    year: '2025 - Present',
    title: 'Bachelor of Software Development Student',
    subtitle: 'American University of Phnom Penh',
    description:
      'Studying Software Development, building a foundation in programming, web technology, and problem solving.',
    side: 'left',
  },
  {
    year: '2025',
    title: 'Intern - Graphic Designer, Cameraman & Content Creator',
    subtitle: 'RUPP UICC',
    description:
      'Created visual designs and digital content for various projects, assisted in filming, photography, and video production, and developed creative thinking and teamwork through hands-on experience.',
    side: 'right',
  },
  {
    year: '2025',
    title: 'Volunteer',
    subtitle: 'RUPP Sangkran & Angkor Sangkran',
    description:
      'Helped organize community events — learned to work with different kinds of people, communicate effectively as part of a team, and solve problems on the spot.',
    side: 'left',
  },
  {
    year: '2024 - 2025',
    title: 'Design & Analytics Intern',
    subtitle: 'Ministry of Information',
    description:
      'Managed social media channels, designed promotional graphics, and tracked engagement analytics across multiple digital campaigns.',
    side: 'right',
  },
  {
    year: '2024',
    title: 'Design Educator',
    subtitle: 'Rural Teachers Workshop',
    description:
      'Conducted a hands-on training workshop teaching basic graphic design skills and digital tools to school teachers in rural provinces.',
    side: 'left',
  },
];

// PORTFOLIO DATA
const PROJECTS_DATA = [
  {
    title: 'Mochi Nihongo',
    category: 'Language learning',
    description: 'Learn a Japanese word, hear it aloud, then build a sentence with it in a bite-sized picnic lesson.',
    image: mochi,
    alt: 'Strawberry flashcard with the kanji 苺 and four review intervals',
    tags: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://oeunpunhakleap.github.io/Mochi-Nihongo-Showcase/',
    githubUrl: 'https://github.com/oeunpunhakleap/Mochi-Nihongo-Showcase',
  },
  {
    title: 'Fighting Game',
    category: 'Arcade',
    description: 'Choose from 17 fighters and 16 arenas. Practice combos in training mode or challenge a friend over LAN.',
    image: fighters,
    alt: 'Phoenix and Oni fighting on a rooftop at sunset in Python Fighters',
    tags: ['Python', 'Pygame', 'LAN'],
    githubUrl: 'https://github.com/lim01-ui/Fighting-Game',
    guide: '#quick-start',
  },
  {
    title: 'Waste Classification',
    category: 'Computer vision',
    description: 'Suggest a waste category from a photo and compare how well the model handles studio shots and cluttered backgrounds.',
    image: waste,
    alt: 'Waste Classifier upload screen with an empty photo input and suggested category panel',
    tags: ['PyTorch', 'EfficientNet', 'Gradio'],
    githubUrl: 'https://github.com/CHADZ40/Waste-Classification',
    guide: '#results',
  },
  {
    title: 'Phnom Penh Weather',
    category: 'Machine learning',
    description:
      'Use historical weather data from Cambodia to forecast the next seven days in Phnom Penh.',
    image: 'https://i.pinimg.com/1200x/bc/60/6d/bc606ddea1a6795e15a6b0d14e464b94.jpg',
    tags: ['Python', 'Numpy', 'Pandas', 'XGBoost', 'Scikit-learn'],
    liveUrl: null,
    githubUrl: 'https://github.com/oeunpunhakleap/Weather_Prediction',
    isPrivateRepo: false,
  },
  {
    title: 'Jeat Nas',
    category: 'Khmer recipes',
    description:
      'A web platform dedicated to showcasing traditional Khmer cuisine recipes, featuring interactive search, step-by-step guides, and location recommendations.',
    image: jeatNasImage,
    tags: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: null,
    githubUrl: 'https://github.com/oeunpunhakleap/webproject',
    isPrivateRepo: false,
  },
  {
    title: 'Cisco Packet Tracer',
    category: 'Networking',
    description:
      'Custom enterprise network topology configuration incorporating DHCP servers, NAT translation, VLAN segmentation, and multi-router subnetting.',
    image: 'https://i.pinimg.com/1200x/5e/dd/e3/5edde3a87543e1ede048eda5c8706fe3.jpg',
    tags: ['Cisco PT', 'Networking', 'VLAN / NAT'],
    liveUrl: null,
    githubUrl: null,
  },
];

const CERTIFICATES_DATA = [
  {
    title: 'ETEC Basic Network and Cybersecurity',
    issuer: 'Education',
    date: '2026',
    description: 'Successfully completed first step of Network Essentail and Cybersecurity.',
  },
  {
    title: 'Graphic Design Educator & Workshop Facilitator',
    issuer: 'Rural Teachers Workshop',
    date: '2024',
    description: 'Recognized for conducting digital graphic design training for educators in rural provinces.',
  },
];

function ProjectCard({ project }) {
  const preview = useRef(null);
  const [failed, setFailed] = useState(false);
  const { title, image, alt, category, description, tags, liveUrl, githubUrl, guide } = project;

  return (
    <article className="project-card">
      <header><i aria-hidden="true" />{category}</header>
      {failed ? <div className="no-shot" aria-hidden="true">&lt;/&gt;</div> : (
        <>
          <button className="shot" aria-label={`Enlarge preview of ${title}`}
            onClick={() => preview.current.showModal()}>
            <img src={image} loading="lazy" alt={alt || title} onError={() => setFailed(true)} />
            <FiMaximize2 aria-hidden="true" />
          </button>
          <dialog ref={preview} aria-label={title} onClick={e => {
            if (e.target === preview.current) preview.current.close();
          }}>
            <header>{title}
              <button aria-label="Close preview" onClick={() => preview.current.close()}><FiX /></button>
            </header>
            <img src={image} alt={alt || title} loading="lazy" />
          </dialog>
        </>
      )}
      <div className="details">
        <h3>{title}</h3>
        <p>{description}</p>
        <ul>{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        <footer>
          {liveUrl && <a className="play" href={liveUrl}><FiPlay />Live demo</a>}
          {guide && <a href={githubUrl + guide}>{guide === '#results' ? 'Results' : 'Setup'} <FiArrowUpRight /></a>}
          {githubUrl && <a href={githubUrl}><FaGithub />GitHub</a>}
        </footer>
      </div>
    </article>
  );
}

// Pixel icons on a 16-by-16 grid, in timeline order.
const star = 'M7 1h2v4h2v2h4v2h-4v2H9v4H7v-4H5V9H1V7h4V5h2Z';
const milestones = [
  // Graduation cap
  'M7 2h2v1h3v1h2v1h2v2h-2v1h-2v1H9v1H7V9H4V8H2V7H0V5h2V4h2V3h3ZM3 9h1v1h3v1h2v-1h3V9h1v4h-2v1H5v-1H3ZM14 8h1v3h1v2h-2Z',
  // Camera
  'M5 2h6v2h4v1h1v8h-1v1H1v-1H0V5h1V4h4ZM6 6v1H5v4h1v1h4v-1h1V7h-1V6ZM7 8h2v2H7ZM13 6h2v1h-2Z',
  // Heart
  'M2 2h4v1h1v1h2V3h1V2h4v1h1v1h1v4h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4v-1H3v-1H2V9H1V8H0V4h1V3h1ZM3 4h2v1H3v2H2V5h1Z',
  // Chart
  'M1 9h3v4H1ZM6 6h3v7H6ZM11 2h3v11h-3ZM0 14h16v1H0Z',
  // Open book
  'M0 2h5v1h2v1h2V3h2V2h5v11h-5v1H9v1H7v-1H5v-1H0ZM2 4v7h3v1h2V6H5V5H4V4ZM14 4h-2v1h-1v1H9v6h2v-1h3Z',
];

const Experience = () => {
  const [activeTab, setActiveTab] = useState('projects');
  useEffect(() => {
    const showProjects = (event) => {
      if (event.target.closest('a[href="#experience2"]')) setActiveTab('projects');
    };
    document.addEventListener('click', showProjects);
    return () => document.removeEventListener('click', showProjects);
  }, []);

  return (
    <section id="experience" aria-labelledby="timeline-heading">
      <div className="history">
        <p className="caption">✦ &nbsp; Timeline &nbsp; ✦</p>
        <h2 id="timeline-heading">Experience <span>&amp;</span> Education</h2>
        <ol>
          {TIMELINE_DATA.map((item, index) => (
            <li key={item.year + item.subtitle}>
              <div className="history-date">{item.year}</div>
              <div className="history-node" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="26" height="26" shapeRendering="crispEdges">
                  <path fill="currentColor" fillRule="evenodd" d={milestones[index] || star} />
                </svg>
              </div>
              <article>
                <h3>{item.title}</h3>
                <p className="organization">{item.subtitle}</p>
                <p>{item.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>

      <div id="experience2" className="work">
        <p className="caption">✦ &nbsp; Portfolio &nbsp; ✦</p>
        <h2>My work<span>.</span></h2>
        <div className="work-switch" role="group" aria-label="Show portfolio section">
          {['projects', 'certificates'].map(tab => (
            <button key={tab} aria-pressed={activeTab === tab} onClick={() => setActiveTab(tab)}>
              {tab}
            </button>
          ))}
        </div>
        <div className="w-full">
          {activeTab === 'projects' && (
            <div className="project-grid">
              {PROJECTS_DATA.map(project => <ProjectCard key={project.title} project={project} />)}
            </div>
          )}

          {/* CERTIFICATES */}
          {activeTab === 'certificates' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CERTIFICATES_DATA.map((cert, idx) => (
                <div key={idx} className="flex flex-col justify-between rounded-2xl border border-slate-700/70 bg-slate-900/75 p-8 text-white shadow-xl shadow-slate-950/20 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 text-xs font-semibold mb-4">
                      {cert.date}
                    </span>
                    <h3 className="text-xl font-bold text-white mb-2">{cert.title}</h3>
                    <p className="text-orange-300 font-medium text-xs mb-4">{cert.issuer}</p>
                    <p className="text-slate-400 text-sm leading-relaxed">{cert.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>      
    </section>
  );
};

export default Experience;
