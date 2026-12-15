import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="relative w-24 h-24 rounded-full overflow-hidden border border-[#D4B483]/60 mb-5">
        <Image src="/images/sv-logo.jpg" alt="S. V. Jewellers" fill className="object-cover" />
      </div>
      <h1 className="font-heading text-5xl gold-gradient-text font-bold">404</h1>
      <p className="font-heading text-xl text-[#F5EFE6] mt-2">This Treasure Could Not Be Found</p>
      <p className="text-xs text-[#A9B1BD] mt-2 max-w-md">
        The page you are looking for may have moved. Explore our curated collections or design your own bespoke piece.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="px-6 py-3 rounded-full btn-gold-shimmer text-xs uppercase tracking-wider">
          Return Home
        </Link>
        <Link href="/collections" className="px-6 py-3 rounded-full btn-outline-gold text-xs uppercase tracking-wider">
          Browse Collections
        </Link>
      </div>
    </div>
  );
}
