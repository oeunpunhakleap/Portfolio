import {
  SiBootstrap,
  SiCss,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiPython,
  SiPandas,
  SiNumpy,
} from 'react-icons/si';

const SKILLS = [
  { name: 'HTML5', category: 'Markup', icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS3', category: 'Style', icon: SiCss, color: '#1572B6' },
  { name: 'Bootstrap', category: 'Framework', icon: SiBootstrap, color: '#7952B3' },
  { name: 'JavaScript', category: 'Language', icon: SiJavascript, color: '#F7DF1E' },
  { name: 'React', category: 'Library', icon: SiReact, color: '#61DAFB' },
  { name: 'Tailwind CSS', category: 'Utility CSS', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Python', category: 'Language', icon: SiPython, color: '#3776AB' },
  { name: 'NumPy', category: 'Data Science', icon: SiNumpy, color: '#4DABCF' },
  { name: 'Pandas', category: 'Data Analysis', icon: SiPandas, color: '#E70488' },
  { name: 'Git', category: 'Version Control', icon: SiGit, color: '#F05032' },
  { name: 'GitHub', category: 'Code Hosting', icon: SiGithub, color: '#FFFFFF' },
  { name: 'Figma', category: 'Design', icon: SiFigma, color: '#F24E1E' },
];

export default function Skills() {
  return <section id="skills" className="wrap">
    <p className="caption">✦ &nbsp; Skills</p>
    <h2>My toolkit<span>.</span></h2>
    <ul>{SKILLS.map(({name,category,icon:Icon,color})=>
      <li key={name} style={{'--icon':color}}>
        <Icon aria-hidden="true"/><div>{name}<small>{category}</small></div>
      </li>)}</ul>
  </section>;
}
