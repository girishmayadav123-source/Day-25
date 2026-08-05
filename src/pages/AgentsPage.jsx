import './AgentsPage.css'

const agents = [
  { name: 'Olivia Bennett', role: 'Luxury & waterfront homes', area: 'Westside · Coastal', homes: '48 homes sold', image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&q=85' },
  { name: 'Marcus Chen', role: 'First-time home buyers', area: 'Downtown · Eastside', homes: '36 homes sold', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85' },
  { name: 'Ava Rodriguez', role: 'Family homes & relocations', area: 'North County', homes: '62 homes sold', image: 'https://images.unsplash.com/photo-1551836022-4c4c79ecde51?auto=format&fit=crop&w=700&q=85' },
]

function AgentCard({ agent }) {
  return <article className="agent-card"><img src={agent.image} alt={agent.name} /><div className="agent-info"><span className="agent-label">LICENSED REALTOR®</span><h2>{agent.name}</h2><p>{agent.role}</p><div className="agent-meta"><span>⌖ {agent.area}</span><span>✦ {agent.homes}</span></div><button>View profile <span>→</span></button></div></article>
}

function AgentsPage() {
  return <div className="agents-page">
    <section className="agents-hero"><div><p className="eyebrow">MEET OUR PEOPLE</p><h1>Guidance that feels<br /><em>like home.</em></h1></div><p className="hero-copy">Our agents pair local knowledge with a deeply personal approach, helping you move forward with confidence.</p></section>
    <section className="agents-content"><div className="agents-toolbar"><div><p className="eyebrow">OUR TEAM</p><h2>Find your perfect match.</h2></div>
    {/* <button className="filter-button">⌄ &nbsp; Filter by neighborhood</button> */}
    </div><div className="agents-grid">{agents.map((agent) => <AgentCard key={agent.name} agent={agent} />)}</div></section>
    <section className="agent-cta"><span className="abstract-sun">◒</span><div><p className="eyebrow">NOT SURE WHERE TO START?</p><h2>Tell us what matters most.</h2><p>We'll connect you with someone who truly gets it.</p></div><button>Let's talk <span>→</span></button></section>
  </div>
}
export default AgentsPage