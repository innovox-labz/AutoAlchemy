import {ComparisonMatrix} from '../components/ComparisonMatrix';
import {PageHeader} from '../components/PageHeader';
import {ProcessTimeline} from '../components/ProcessTimeline';
import {StackedServices} from '../components/StackedServices';
import {usePageMeta} from '../hooks/usePageMeta';

export function ServicesPage() {
  usePageMeta(
    'Services & Comparison — Auto Alchemy',
    'Compare paint protection film (PPF), ceramic coating, and graphene coating specs side by side. Placeholder pricing and details.',
  );

  return (
    <>
      <PageHeader
        kicker="Protection Overview"
        title="Services & Comparison"
        description="Inspect all three protection specs, compare what each layer actually delivers, and review our four-gear bay workflow."
        breadcrumbs={[
          {label: 'Home', to: '/'},
          {label: 'Services'},
        ]}
      />

      <StackedServices />
      <ComparisonMatrix />
      <ProcessTimeline />
    </>
  );
}
