import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Plus, Copy, Sparkles } from 'lucide-react';
import { fetchEpics, fetchInsights, generateEpic } from './api';
import './styles.css';

const tabs = ['Home', 'Insights', 'Roadmap', 'JIRA'];

function Nav({ active, setActive }) {
  return <nav className="tabs" aria-label="Primary navigation">
    {tabs.map(tab => <button key={tab} className={active === tab ? 'active' : ''} onClick={() => setActive(tab)}>{tab}</button>)}
  </nav>;
}

function InsightCard({ insight, expanded, onToggle }) {
  return <article className="card insight-card">
    <button className="card-main" onClick={onToggle} aria-expanded={expanded}>
      <span className="identifier">{insight.identifier}</span>
      <span className="tag">{insight.tag}</span>
      <strong>{insight.title}</strong>
      {expanded ? <ChevronDown /> : <ChevronRight />}
    </button>
    {expanded && <div className="expanded">
      <p>{insight.description}</p>
      <dl>
        <dt>Source epic</dt><dd>{insight.sourceEpicKey}</dd>
        <dt>Comment</dt><dd>{insight.sourceCommentId}</dd>
        <dt>Status</dt><dd>{insight.status}</dd>
      </dl>
    </div>}
  </article>;
}

function InsightsView({ insights, title = 'Tracked insights' }) {
  const [expandedId, setExpandedId] = useState(insights[0]?.id);
  return <section className="panel">
    <div className="panel-header"><div><h1>{title}</h1><p>List all insights pulled from comments of Jira epics chosen to track.</p></div><button className="icon-button" aria-label="Add insight"><Plus /></button></div>
    <div className="scroll-list">
      {insights.map(insight => <InsightCard key={insight.id} insight={insight} expanded={expandedId === insight.id} onToggle={() => setExpandedId(expandedId === insight.id ? null : insight.id)} />)}
    </div>
  </section>;
}

function JiraView({ epics }) {
  const [template, setTemplate] = useState('Standard epic');
  const [prompt, setPrompt] = useState('Improve product-owner workflow for creating Jira epics from tracked insights');
  const [draft, setDraft] = useState(null);
  const [copied, setCopied] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setDraft(await generateEpic({ template, prompt, projectKey: 'IUVB INT' }));
  }

  async function copyDraft() {
    await navigator.clipboard.writeText(draft.copyPasteText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return <div className="grid two">
    <section className="panel"><h1>Tracked Jira epics</h1><p>List Jira epics chosen to track.</p>
      <div className="scroll-list compact">{epics.map(epic => <article className="card" key={epic.id}><span className="identifier">{epic.jiraKey}</span><strong>{epic.title}</strong><p>{epic.projectKey} · {epic.status} · Insights {epic.linkedInsightIds}</p></article>)}</div>
    </section>
    <section className="panel"><h1>Copy-paste to create JIRA</h1><p>Generate a Jira-ready epic draft.</p>
      <form onSubmit={submit} className="generator">
        <label>Prompt template<select value={template} onChange={e => setTemplate(e.target.value)}><option>Standard epic</option><option>Discovery epic</option><option>Delivery epic</option></select></label>
        <label>Prompt to generate<textarea value={prompt} onChange={e => setPrompt(e.target.value)} /></label>
        <button className="primary" type="submit"><Sparkles size={18} /> Submit</button>
      </form>
      {draft && <div className="draft"><div className="draft-actions"><strong>{draft.title}</strong><button onClick={copyDraft}><Copy size={16} /> {copied ? 'Copied' : 'Copy'}</button></div><pre>{draft.copyPasteText}</pre><button className="primary secondary">Create JIRA</button></div>}
    </section>
  </div>;
}

function RoadmapView({ epics }) {
  const grouped = useMemo(() => epics.reduce((acc, epic) => ({ ...acc, [epic.status]: [...(acc[epic.status] || []), epic] }), {}), [epics]);
  return <section className="panel"><h1>Roadmap</h1><div className="roadmap">{Object.entries(grouped).map(([status, items]) => <div className="lane" key={status}><h2>{status}</h2>{items.map(item => <article className="card" key={item.id}><span className="identifier">{item.jiraKey}</span><strong>{item.title}</strong><p>{item.linkedInsightIds}</p></article>)}</div>)}</div></section>;
}

export default function App() {
  const [active, setActive] = useState('Home');
  const [insights, setInsights] = useState([]);
  const [epics, setEpics] = useState([]);
  useEffect(() => { fetchInsights().then(setInsights); fetchEpics().then(setEpics); }, []);

  return <main className="app"><header><div><p className="eyebrow">Product owner assistant</p><h1>PO Helper</h1></div><Nav active={active} setActive={setActive} /></header>
    {active === 'Home' && <div className="grid"><InsightsView insights={insights.slice(0, 4)} title="Home insights" /><RoadmapView epics={epics} /></div>}
    {active === 'Insights' && <InsightsView insights={insights} />}
    {active === 'Roadmap' && <RoadmapView epics={epics} />}
    {active === 'JIRA' && <JiraView epics={epics} />}
  </main>;
}
