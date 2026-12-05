import HomePage from '@/components/HomePage';
import { HOME_TEXT } from '@/content/home';
import { HUB_PATHS } from '@/content/translations';
import { pageMeta } from '@/site/seo';

const t = HOME_TEXT.en;

export const metadata = {
  ...pageMeta({
    title: t.metaTitle,
    description: t.metaDescription,
    path: '/',
    lang: 'en',
    languages: HUB_PATHS,
  }),
  // the hub title already names the site, so skip the "| Save North Korea" template
  title: { absolute: t.metaTitle },
};

export default function Home() {
  return <HomePage lang="en" />;
}
