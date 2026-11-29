import { useTranslation } from '../hooks/useTranslation';
import { useSEO } from '../hooks/useSEO';
import PageHeader from '../components/PageHeader';
import OurTruckShowcase from '../components/OurTruckShowcase';

export default function TruckCategoriesPage() {
  const { t } = useTranslation();
  useSEO(t.seo.truckCategories);

  return (
    <>
      <PageHeader
        eyebrow={t.truckPage.eyebrow}
        title={t.truckPage.heading}
        subtitle={t.truckPage.subtext}
      />
      <OurTruckShowcase />
    </>
  );
}
