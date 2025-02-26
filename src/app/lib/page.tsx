import Link from "next/link";

export default function KnowledgePage() {
  return (
    <>
      <h1 className="font-serif text-2xl mb-8 leading-none">
        Знания
      </h1>

      <div>
        <Link href="/lib/tarot-for-war">
          Таро на войну
        </Link>
      </div>
    </>
  );
}
