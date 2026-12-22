import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const BLOG = 'src/content/blog';

// Sources behind the pages that aren't Markdown, by the page's path without its language.
const PAGE_SOURCES = {
  '/': ['src/pages/index.astro', 'src/pages/[lang]/index.astro'],
  '/about/': ['src/components/AboutBody.astro', 'src/i18n/about-content.ts'],
  '/faq/': ['src/i18n/faq-content.ts'],
  '/friends/': ['src/components/FriendsBody.astro', 'src/i18n/friends-content.ts'],
  '/how-to/': ['src/components/HowToBody.astro', 'src/i18n/howto-content.ts'],
  '/privacy/': ['src/components/PrivacyBody.astro', 'src/i18n/privacy-content.ts'],
};

/** Answers when the content behind a URL last changed, for the sitemap. */
export class LastModified {
  constructor() {
    this.commitDates = this.readCommitDates();
  }

  /** ISO date for a page URL, or undefined where it isn't known: no date is better than a wrong one. */
  of(url) {
    const [, lang = 'en', path] = new URL(url).pathname.match(/^(?:\/([a-z]{2})(?=\/))?(\/.*)$/);
    if (path === '/blog/') return this.newest(this.posts(lang).map(slug => this.postDate(lang, slug)));
    if (path.startsWith('/blog/')) return this.postDate(lang, path.slice(6, -1));
    if (path.startsWith('/docs/')) {
      const folder = lang === 'en' ? 'docs' : `docs-${lang}`;
      return this.commitDates.get(`src/content/${folder}/${path.slice(6, -1) || 'index'}.md`);
    }
    return this.newest((PAGE_SOURCES[path] ?? []).map(file => this.commitDates.get(file)));
  }

  posts(lang) {
    return readdirSync(`${BLOG}/${lang}`).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3));
  }

  // The same dates the post shows its readers and states in its structured data.
  postDate(lang, slug) {
    const file = `${BLOG}/${lang}/${slug}.md`;
    if (!existsSync(file)) return undefined;
    const frontmatter = readFileSync(file, 'utf8').split('---')[1];
    const field = name => frontmatter.match(new RegExp(`^${name}: *([\\d-]+)`, 'm'))?.[1];
    return field('updated') ?? field('date');
  }

  newest(dates) {
    return dates.filter(Boolean).sort().at(-1);
  }

  // A shallow clone dates every file to its one commit, so its history is ignored.
  readCommitDates() {
    const dates = new Map();
    try {
      const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1 << 28 });
      if (git('rev-parse', '--is-shallow-repository').trim() === 'true') {
        console.warn('[lastmod] shallow clone: only blog posts get a date in the sitemap');
        return dates;
      }
      let date = '';
      for (const line of git('-c', 'core.quotepath=off', 'log', '--format=@%cs', '--name-only', '--', 'src').split('\n')) {
        if (line.startsWith('@')) date = line.slice(1);
        else if (line && !dates.has(line)) dates.set(line, date);
      }
    } catch {
      console.warn('[lastmod] no git history: only blog posts get a date in the sitemap');
    }
    return dates;
  }
}
