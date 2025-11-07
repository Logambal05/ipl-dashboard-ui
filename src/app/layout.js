import "./globals.css";

export const metadata = {
  title: "IPL Dashboard",
  description: "IPL Data Visualization Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">{children}</body>
    </html>
  );
}
