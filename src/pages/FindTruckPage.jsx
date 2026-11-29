import { useTranslation } from '../hooks/useTranslation';
import { useSEO } from '../hooks/useSEO';
import PageHeader from '../components/PageHeader';
import EnquiryForm from '../components/EnquiryForm';

export default function FindTruckPage() {
  const { t } = useTranslation();
  useSEO(t.seo.findTruck);

  return (
    <>
      <PageHeader
        eyebrow={t.nav.findTruck}
        title={t.enquiryForm.heading}
        subtitle={t.enquiryForm.subtext}
      />

      <section className="bg-slate-50 py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <EnquiryForm compact />
        </div>
      </section>
    </>
  );
}
