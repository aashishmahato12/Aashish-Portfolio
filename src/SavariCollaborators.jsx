import React from 'react';
import { savariCollaborators } from './portfolio-data.js';
import './savari-collaborators.css';

export default function SavariCollaborators() {
  return <section className="savari-team" aria-label="Savari collaborators">
    <h3>Made together<span>.</span></h3>
    <p className="savari-team-intro">The team behind Savari.</p>
    <ul>{savariCollaborators.map(person => <li key={person.name}>
      <img src={person.photo} alt={person.name} width="64" height="64" loading="lazy" decoding="async" />
      <div><strong>{person.name}</strong><span>{person.role}</span></div>
    </li>)}</ul>
  </section>;
}
