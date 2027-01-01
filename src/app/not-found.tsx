import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="text-2xl">ページが見つかりません</h1>
      <p className="mt-4">
        <Link href="/" className="link">
          決まったことの一覧へ
        </Link>
      </p>
    </>
  );
}
