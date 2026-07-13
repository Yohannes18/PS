import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="container">
      <Header />
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  );
}
