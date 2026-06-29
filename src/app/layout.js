import "./globals.css";

export const metadata = {
  title: "Saimrunal Chappidi — Resume",
  description:
    "Resume of Saimrunal Chappidi, Business Analytics & Information Systems student at USF with a concentration in Cybersecurity.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-800 antialiased">{children}</body>
    </html>
  );
}
