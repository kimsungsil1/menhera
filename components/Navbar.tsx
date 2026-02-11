import Link from 'next/link';

const links = [
  { href: '/meaning', label: '멘헤라 뜻' },
  { href: '/test', label: '멘헤라 테스트' },
  { href: '/love', label: '연애 가이드' },
  { href: '/style', label: '야미카와이 스타일' },
  { href: '/resources', label: '리소스' }
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
      <nav className="container-base flex items-center justify-between py-3">
        <Link href="/" className="text-lg font-bold text-ink">
          멘헤라 가이드
        </Link>
        <ul className="hidden gap-4 text-sm md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link className="hover:text-primary" href={link.href}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/test"
          className="rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white hover:bg-blue-600"
        >
          무료 테스트
        </Link>
      </nav>
    </header>
  );
}
