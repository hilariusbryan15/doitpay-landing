import LegalPage from '@/components/LegalPage';

export const metadata = { title: 'Syarat dan ketentuan', alternates: { canonical: '/syarat-ketentuan/' } };

export default function Page() {
  return <LegalPage slug="syarat-ketentuan" title="Syarat dan ketentuan" updated="Mei 2026" />;
}
