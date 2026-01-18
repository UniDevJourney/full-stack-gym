import { Link } from "wouter";

export default function WireframeNav() {
  return (
    <div className="fixed top-0 left-0 right-0 bg-white border-b-4 border-gray-800 z-50 p-4">
      <div className="flex gap-4 justify-center flex-wrap">
        <Link href="/">
          <a className="px-4 py-2 border-2 border-gray-800 font-mono text-sm hover:bg-gray-100">
            User Landing
          </a>
        </Link>
        <Link href="/flow">
          <a className="px-4 py-2 border-2 border-gray-800 font-mono text-sm hover:bg-gray-100">
            Flow Diagram
          </a>
        </Link>
        <Link href="/owner/login">
          <a className="px-4 py-2 border-2 border-gray-800 font-mono text-sm hover:bg-gray-100">
            Owner Login
          </a>
        </Link>
        <Link href="/owner/dashboard">
          <a className="px-4 py-2 border-2 border-gray-800 font-mono text-sm hover:bg-gray-100">
            Owner Dashboard
          </a>
        </Link>
      </div>
    </div>
  );
}
