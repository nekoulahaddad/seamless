import type { SiteProfile } from '../../../build/site-profile-schema';
import { siteMark } from './browser-brand';
import { escapeHtml as esc } from './escape-html';

export function renderFooter(profile:Pick<SiteProfile,'name'>,homeHref='/#hero'):string {
  const name=esc(profile.name);
  return `<footer class="cinematic-footer">
    <a class="footer-brand" href="${esc(homeHref)}">
      <img class="brand-mark" src="${siteMark}" width="44" height="44" alt="">
      <span>${name}</span>
    </a>
    <div class="footer-signoff">
      <small>© 2026 ${name}. All rights reserved.</small>
      <small class="dev-credit">Crafted with <span class="credit-heart">♡</span> by
        <a href="https://nmax.tech" target="_blank" rel="noopener noreferrer">NMAX</a></small>
    </div>
  </footer>`;
}
