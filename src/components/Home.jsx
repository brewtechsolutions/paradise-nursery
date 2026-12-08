import { Hero } from '../App.jsx';

/**
 * The Home route reuses the landing page hero that lives in App.jsx so the
 * marketing page is rendered from a single source.
 */
export default function Home() {
  return <Hero />;
}
