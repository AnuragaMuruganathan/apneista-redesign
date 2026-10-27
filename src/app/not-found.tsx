import Image from "next/image";
import Link from "next/link";
import deep from "@/assets/images/misc/book.webp";

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-(--screen) items-center overflow-hidden bg-trench">
      <Image src={deep} alt="" fill sizes="100vw" placeholder="blur" className="-z-10 object-cover opacity-50" />
      <div className="container-x">
        <p className="meta text-sky">404</p>
        <h1 className="display h-xl mt-tight max-w-[12ch]">Too deep. Time to surface.</h1>
        <div className="mt-tight flex flex-wrap gap-tight">
          <Link href="/" className="btn btn-light">
            Back to the surface
          </Link>
          <Link href="/courses" className="btn btn-ghost">
            See courses
          </Link>
        </div>
      </div>
    </main>
  );
}
