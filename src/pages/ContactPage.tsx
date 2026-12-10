import { ContactSection } from '@/src/components/home/ContactSection';
import { DocumentMeta } from '@/src/components/seo/DocumentMeta';
import { usePortfolio } from '@/src/context/PortfolioContext';

export function ContactPage() {
  const { bootstrap } = usePortfolio();
  if (!bootstrap) return null;

  return (
    <>
      <DocumentMeta
        title={`Contact — ${bootstrap.settings.brandName}`}
        description={`Contact ${bootstrap.settings.brandName} for executive IT strategy, full-stack engineering, and interactive web builds.`}
      />
      <div className="pt-16">
        <ContactSection settings={bootstrap.settings} socialLinks={bootstrap.socialLinks} />
      </div>
    </>
  );
}
