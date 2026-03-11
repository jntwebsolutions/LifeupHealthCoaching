import "./globals.css";
import Link from "next/link";
export default function NotFound() {
  return (
    <div className="notfound-container">
      <div className="notfound-box">
        <h1 className="notfound-code">404</h1>
        <h2 className="notfound-title">Page Not Found</h2>
        <p className="notfound-text">
          Sorry, the page you’re looking for doesn’t exist or has been moved.
        </p>
        <Link href="/" className="common-btn">
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
