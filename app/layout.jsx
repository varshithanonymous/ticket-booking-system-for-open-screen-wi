import "./globals.css";

export const metadata = { 
  title: "Open screener",
  description: "Feel the warmth with loved ones"
};

export default function RootLayout({ children }) {
  return (
    <html className="font-sans">
      <body>{children}</body>
    </html>
  );
}