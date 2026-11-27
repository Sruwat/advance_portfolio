import {
  ArrowRight, ArrowUpRight, Boxes, Building2, CarFront, ChevronDown, ChevronUp, Cpu,
  FileSearch, GitPullRequest, Globe2, Grid2X2, HeartHandshake, Landmark, Milk, Package,
  ShoppingBag, Smartphone, Truck, UsersRound, Zap,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import crmDashboard from '../assets/CRM/crm dashboard.png';
import erpDashboard from '../assets/ERP/dashboard.png';
import hrmsDashboard from '../assets/HRMS/Emp_Dashboard.png';
import aiwanaPreview from '../assets/showcase/aiwana.webp';
import astrinkPreview from '../assets/showcase/astrink-web.webp';
import auraPreview from '../assets/showcase/aura.webp';
import bccPreview from '../assets/showcase/bcc.webp';
import disDashboard from '../assets/showcase/dis.webp';
import goridePreview from '../assets/showcase/goride.webp';
import iconicaPreview from '../assets/showcase/iconica.webp';
import kwickPreview from '../assets/showcase/kwick.webp';
import nxteMobilePreview from '../assets/showcase/nxte-app.webp';
import nxtePreview from '../assets/showcase/nxte-web.webp';
import shubhPreview from '../assets/showcase/shubh.webp';
import wheatrajaPreview from '../assets/showcase/wheatraja.webp';
import { showcaseProjects, workCategories, type WorkCategory, type WorkProject } from './workShowcaseData';
import './work-showcase.css';

const projectIcons = {
  bank: Landmark, build: Building2, energy: Zap, vehicle: CarFront, globe: Globe2,
  milk: Milk, truck: Truck, bag: ShoppingBag, ai: Cpu, match: HeartHandshake,
  rider: Package, people: UsersRound, boxes: Boxes, pipeline: GitPullRequest, docs: FileSearch,
};

const filterIcons = { All: Grid2X2, Websites: Globe2, 'E-commerce': ShoppingBag, 'Mobile Apps': Smartphone, SaaS: Boxes };

const projectImages: Record<string, string> = {
  crm: crmDashboard,
  erp: erpDashboard,
  hrms: hrmsDashboard,
  dis: disDashboard,
  aiwana: aiwanaPreview,
  'astrink-web': astrinkPreview,
  aura: auraPreview,
  bcc: bccPreview,
  goride: goridePreview,
  iconica: iconicaPreview,
  kwick: kwickPreview,
  'nxte-app': nxteMobilePreview,
  'nxte-web': nxtePreview,
  shubh: shubhPreview,
  wheatraja: wheatrajaPreview,
};

const featuredCount = 6;
const filters = ['All', ...workCategories] as const;
type WorkFilter = 'All' | WorkCategory;

function WorkCard({ project }: { project: WorkProject }) {
  const Icon = projectIcons[project.icon];
  const image = projectImages[project.id];
  const isApp = project.category === 'Mobile Apps';
  const address = project.site && new URL(project.site).hostname;
  const siteLabel = isApp ? 'Product page' : project.category === 'SaaS' ? 'Product site' : 'Visit site';

  return (
    <li className={`work-card work-tone-${project.tone}`}>
      <article aria-labelledby={`work-${project.id}`}>
        <div className={`work-visual${isApp ? ' work-visual-app' : ''}`}>
          {image ? (
            <img className="work-image" src={image} alt={`${project.name} screenshot`} loading="lazy" decoding="async" />
          ) : (
            <div className="work-art" aria-hidden="true">
              <div className="work-art-symbol"><Icon strokeWidth={1.35} /></div>
            </div>
          )}
          {project.status && <span className="work-status">{project.status}</span>}
        </div>
        <div className="work-card-info">
          <div className="work-card-label">{project.label}</div>
          <h3 id={`work-${project.id}`}>{project.name}</h3>
          <p>{project.summary}</p>
          {(project.casePath || project.site || project.domain) && (
            <div className="work-card-actions">
              {project.casePath && (
                <Link to={project.casePath} aria-label={`View ${project.name} case study`}>
                  Case study <ArrowRight size={15} aria-hidden="true" />
                </Link>
              )}
              {project.site && (
                <a href={project.site} target="_blank" rel="noopener noreferrer"
                  aria-label={`${siteLabel}: ${project.name} (opens in a new tab)`}>
                  {project.casePath || isApp ? siteLabel : address} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              {project.domain && <span className="work-domain">{project.domain}</span>}
            </div>
          )}
        </div>
      </article>
    </li>
  );
}

export function WorkShowcase() {
  const [filter, setFilter] = useState<WorkFilter>('All');
  const [expanded, setExpanded] = useState(false);
  const filtered = filter === 'All' ? showcaseProjects : showcaseProjects.filter((project) => project.category === filter);
  const visible = filter === 'All' && !expanded ? filtered.slice(0, featuredCount) : filtered;

  return (
    <section className="content-section work-showcase" id="work" aria-labelledby="work-title">
      <header className="work-heading">
        <div>
          <p className="work-kicker"><span /> Project portfolio</p>
          <h2 id="work-title">Selected work<span>.</span></h2>
        </div>
        <p>Websites, online stores, mobile apps, and business software I’ve worked on.</p>
      </header>
      <div className="work-controls">
        <div className="work-filters" role="group" aria-label="Filter projects">
          {filters.map((option) => {
            const Icon = filterIcons[option];
            return (
              <button type="button" key={option} aria-pressed={filter === option} aria-controls="work-grid"
                onClick={() => { setFilter(option); setExpanded(false); }}>
                <Icon size={16} aria-hidden="true" /> {option}
              </button>
            );
          })}
        </div>
        <p className="work-count" aria-live="polite" aria-atomic="true">
          {visible.length === filtered.length ? `${visible.length} projects` : `${visible.length} of ${filtered.length} projects`}
        </p>
      </div>
      <ul className="work-grid" id="work-grid">
        {visible.map((project) => <WorkCard key={project.id} project={project} />)}
      </ul>
      {filter === 'All' && (
        <div className="work-more">
          <button type="button" aria-expanded={expanded} aria-controls="work-grid"
            onClick={() => {
              if (expanded) document.getElementById('work-title')?.scrollIntoView({ block: 'start' });
              setExpanded(!expanded);
            }}>
            {expanded ? 'Show featured projects' : `View all ${showcaseProjects.length} projects`}
            {expanded ? <ChevronUp size={17} aria-hidden="true" /> : <ChevronDown size={17} aria-hidden="true" />}
          </button>
        </div>
      )}
    </section>
  );
}
