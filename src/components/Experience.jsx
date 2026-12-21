import { useState, useRef, useEffect } from 'react';
import { FiArrowUpRight, FiMaximize2, FiPlay, FiX } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import mochi from './mochi.png';
import fighters from './fighters.png';
import waste from './waste.png';
import './projects.css';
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
    <section 
      id="experience" 
      className="relative min-h-screen bg-[#051329] bg-grid-blueprint text-white px-6 md:px-12 py-32 flex flex-col items-center overflow-hidden"
    >
      {/* Corner Crosshair Accents (+ signs) */}
      <div className="absolute top-8 left-8 text-cyan-500/40 font-mono text-xl pointer-events-none">+</div>
      <div className="absolute top-8 right-8 text-cyan-500/40 font-mono text-xl pointer-events-none">+</div>
      <div className="absolute bottom-8 left-8 text-cyan-500/40 font-mono text-xl pointer-events-none">+</div>
      <div className="absolute bottom-8 right-8 text-cyan-500/40 font-mono text-xl pointer-events-none">+</div>

      {/* ==================== 1. TIMELINE SECTION ==================== */}
      <div className="w-full max-w-5xl mb-32 z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/60 text-xs font-mono tracking-wider text-cyan-400 uppercase mb-6 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
            Timeline
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Experience & Education
          </h2>
        </div>

        {/* Timeline Line Wrapper */}
        <div className="relative py-4">
          {/* Central Spine Line */}
          <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-linear-to-b from-cyan-400/10 via-cyan-400/60 to-cyan-400/10 md:left-1/2 md:-translate-x-1/2" />

          {/* Timeline Cards */}
          <div className="flex flex-col gap-8 md:gap-16">
            {TIMELINE_DATA.map((item, index) => {
              const isLeft = item.side === 'left';

              return (
                <div 
                  key={index} 
                  className={`relative flex w-full items-stretch md:items-center ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Node Dot */}
                  <div className="absolute left-5 top-8 z-20 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-[#051329] bg-cyan-400 shadow-md shadow-cyan-500/50 md:left-1/2 md:top-1/2 md:-translate-y-1/2" />
                  <div
                    className={`absolute left-5 top-10 hidden h-0.5 w-10 bg-cyan-400/40 md:top-1/2 md:block ${
                      isLeft ? 'md:left-[calc(50%-2.5rem)]' : 'md:left-1/2'
                    }`}
                  />

                  {/* Card Element */}
                  <div 
                    className={`w-full pl-14 md:w-[46%] md:pl-0 ${
                      isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12 text-left'
                    }`}
                  >
                    <div className="flex h-full flex-col items-start rounded-2xl border border-slate-700/70 bg-slate-900/75 p-5 text-left shadow-xl shadow-slate-950/20 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-2xl md:p-7">
                      
                      {/* Year Badge */}
                      <div className={`inline-block px-3 py-1 rounded-full bg-cyan-400/10 text-cyan-300 border border-cyan-400/20 text-xs font-semibold mb-4 ${
                        isLeft ? 'self-start md:self-end' : 'self-start'
                      }`}>
                        {item.year}
                      </div>

                      {/* Title */}
                      <h3 className="text-lg md:text-xl font-bold text-white mb-1 leading-snug">
                        {item.title}
                      </h3>

                      {/* Subtitle / Organization */}
                      <p className="text-xs md:text-sm font-medium text-orange-300 mb-4">
                        {item.subtitle}
                      </p>

                      {/* Description */}
                      <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Divider */}
      <div className="w-full max-w-5xl border-t border-slate-800/80 mb-32 z-10" />

      {/* ==================== 2. PORTFOLIO SHOWCASE SECTION ==================== */}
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
