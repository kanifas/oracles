import type { Metadata } from 'next';
import KnowledgeComponent from './Knowledge';

export const metadata: Metadata = {
  title: "Каталог знаний по тематикам",
  description: "На этой странице Вы можете найти ссылки...",
};

export default function Page() {
  return <KnowledgeComponent />;
}