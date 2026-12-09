import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { locales, t, href, htmlLang, type Locale } from '../../lib/i18n';
import { getPosts, slugOf } from '../../lib/content';

export const getStaticPaths = () => locales.map((lang) => ({ params: { lang } }));

export async function GET(context: APIContext) {
  const lang = context.params.lang as Locale;
  const d = t(lang);
  const posts = await getPosts(lang);
  return rss({
    title: `${d.meta.siteName} · ${d.blog.title}`,
    description: d.blog.lede,
    site: context.site!,
    customData: `<language>${htmlLang[lang]}</language>`,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: href(lang, `blog/${slugOf(p.id)}`),
    })),
  });
}
