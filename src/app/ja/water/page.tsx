import WaterPage, { waterMetadata } from '@/components/WaterPage';

export const metadata = waterMetadata('ja');

export default function Page() {
  return <WaterPage lang="ja" />;
}
