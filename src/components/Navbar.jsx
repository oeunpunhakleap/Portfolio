import { useEffect, useState } from 'react';
import { FaGithub, FaBars, FaTimes } from 'react-icons/fa';
import './night.css';

const links = {home:'Home', about:'About', skills:'Skills', experience:'Experience', experience2:'Projects'};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    function track() {
      const current = Object.keys(links).filter(id =>
        document.getElementById(id)?.getBoundingClientRect().top <= 125);
      setActive(current.at(-1) || 'home');
    }
    track();
    window.addEventListener('scroll', track, {passive:true});
    return () => window.removeEventListener('scroll', track);
  }, []);
  return <nav className="night-nav" aria-label="Main" onKeyDown={e => {
    if (e.key === 'Escape') setOpen(false);
  }}>
    <div className="wrap">
      <a className="brand" href="#home" onClick={()=>setOpen(false)}>
        <svg width="36" height="36" viewBox="0 0 18 18" aria-hidden="true" shapeRendering="crispEdges">
          <path fill="#f7f6ef" d="M2 2h2v1h1v1h1v1h6V4h1V3h1V2h2v6h1v5h-2v1H3v-1H1V8h1Z"/>
          <path fill="#090d18" d="M3 5h1v1h1v1h8V6h1V5h1v4h1v3h-2v1H4v-1H2V9h1Z"/>
          <path fill="white" d="M5 9h2v2H5zm6 0h2v2h-2z"/>
          <path fill="#f07570" d="M3 14h12v2h-2v2h-2v-2H3Z"/>
        </svg> Punhakleap
      </a>
      <button className="toggle" aria-expanded={open} aria-controls="links" aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open?<FaTimes/>:<FaBars/>}</button>
      <div id="links" className={open?'expanded':''}>
        {Object.entries(links).map(([id,label])=><a key={id} href={'#'+id} aria-current={active===id?'location':undefined} onClick={()=>setOpen(false)}>{label}</a>)}
      </div>
      <a className="gh" href="https://github.com/oeunpunhakleap"><FaGithub/> GitHub ↗</a>
    </div>
  </nav>;
}
