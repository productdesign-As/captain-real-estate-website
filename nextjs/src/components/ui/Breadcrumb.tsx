import Link from "next/link";

/** Home / current page. */
export function Breadcrumb({ current }: { current: string }) {
  return (
    <div className="wrap page-top">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{current}</span>
      </nav>
    </div>
  );
}
