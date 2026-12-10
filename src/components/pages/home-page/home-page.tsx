import {
  DashboardHero,
  DashboardSearch,
  DashboardStats,
  RecentClients,
  UpdatedMeasurements,
} from '@/components/dashboard';
import { Screen } from '@/components/layout';
import { Text } from '@/components/ui';
import { useDashboard } from '@/hooks';

/** The Home tab: greeting, hero, quick search, stat tiles, then recent clients and measurements. */
export function HomePage() {
  const { greeting, hero, stats, recentClients, recentRecords, clientNames } = useDashboard();

  return (
    <Screen>
      <Text variant="screenTitle">{greeting}</Text>
      <DashboardHero title={hero.title} subtitle={hero.subtitle} />
      <DashboardSearch />
      <DashboardStats stats={stats} />
      <UpdatedMeasurements records={recentRecords} clientNames={clientNames} />
      <RecentClients clients={recentClients} />
    </Screen>
  );
}
