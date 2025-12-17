import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Akshat Joshi | Frontend Developer",
  description: "Modern portfolio of Akshat Joshi"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-bg text-white">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
