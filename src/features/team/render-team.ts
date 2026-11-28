import { team } from '../../../content/team';
import { escapeHtml as esc } from '../../shared/render/escape-html';

export function renderTeam(): string {
  const profiles = team.map(({ name, role, portrait, bio }) => `<li class="team-profile">
    <img class="team-portrait" src="${esc(portrait)}" width="224" height="224" alt="" loading="lazy" decoding="async">
    <div class="team-identity"><h3>${esc(name)}</h3><p class="team-role">${esc(role)}</p></div>
    <p class="team-bio">${esc(bio)}</p>
  </li>`).join('');

  return `<section id="team" class="chapter team-chapter" aria-labelledby="team-title">
    <h2 id="team-title" data-journey-point>Our Team</h2>
    <ul class="team-profiles" role="list">${profiles}</ul>
  </section>`;
}
