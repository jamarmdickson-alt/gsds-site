import "./globals.css";

export const metadata = {
  title: "Garden State Document Services",
  description: "Document preparation services in New Jersey",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}