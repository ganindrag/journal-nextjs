import "./globals.css";
import Nav from "./components/Nav";

export const metadata = {
  title: "Journaling App",
  description: "Simple journaling with Strapi backend",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white dark:bg-black text-black dark:text-white min-h-screen">
        <Nav />
        <main className="p-4 max-w-2xl mx-auto">{children}</main>
      </body>
    </html>
  );
}
