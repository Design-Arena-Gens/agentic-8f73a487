import "../styles/globals.css";

export const metadata = {
  title: "Excel Service Hub | Cinematic Promo",
  description: "Immersive 3D cinematic promotional experience for Excel Service Hub."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head />
      <body>{children}</body>
    </html>
  );
}
