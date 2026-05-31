import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="pt-16 min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-[8rem] leading-none text-[#141414] select-none">404</p>
      <h1 className="font-display text-4xl tracking-wider uppercase text-[#f0ede8] -mt-4">Not Found</h1>
      <p className="text-xs text-[#3a3a3a] mt-3 tracking-widest uppercase">This page doesn't exist</p>
      <Link href="/" className="btn-secondary mt-8 text-xs">
        Return to Shop
      </Link>
    </div>
  );
}
