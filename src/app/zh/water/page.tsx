import WaterPage, { waterMetadata } from '@/components/WaterPage';

export const metadata = waterMetadata('zh');

export default function Page() {
  return <WaterPage lang="zh" />;
}
