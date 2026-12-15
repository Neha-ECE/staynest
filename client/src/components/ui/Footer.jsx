export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-6">
        <span className="text-lg font-bold text-rose-500">StayNest</span>
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} StayNest. All rights reserved.
        </p>
      </div>
    </footer>
  );
}