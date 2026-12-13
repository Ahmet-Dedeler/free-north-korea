import WaterPage, { waterMetadata } from '@/components/WaterPage';

export const metadata = waterMetadata('ko');

export default function Page() {
  return <WaterPage lang="ko" />;
}
