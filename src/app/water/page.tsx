import WaterPage, { waterMetadata } from '@/components/WaterPage';

export const metadata = waterMetadata('en');

export default function Page() {
  return <WaterPage lang="en" />;
}
