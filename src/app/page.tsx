import { PortfolioPage } from '@/components/portfolio-page';
import { isLockedSlug } from '@/lib/locked-pages';
import { withLockedCaseStudiesStripped } from '@/lib/portfolio-utils';
import { getCvContent, getPortfolioContent, getSpeakingContent } from '@/sanity/lib';

export const revalidate = 60;

export default async function Home() {
  const [content, cvData, speakingData] = await Promise.all([
    getPortfolioContent(),
    getCvContent(),
    getSpeakingContent()
  ]);
  return <PortfolioPage content={withLockedCaseStudiesStripped(content, isLockedSlug)} cvData={cvData} speakingData={speakingData} />;
}
