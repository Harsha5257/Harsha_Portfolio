import { GoogleTagManager } from "@next/third-parties/google";
import { Quicksand } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import ScrollToTop from "./components/helper/scroll-to-top";
import Navbar from "./components/navbar";
import "./css/card.scss";
import "./css/globals.scss";
const quicksand = Quicksand({ subsets: ["latin"] });

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata = {
  title: "Harsha Priya-AI ML Enthusiast",
  description:
    "Aspiring data scientist with a Bachelor's in Computer Applications with minor specialization in artificial intelligence, passionate about using machine learning and data analysis to solve real-world problems. Eager to learn and contribute to impactful projects, I’m driven by curiosity and a commitment to continuous improvement.HackerRank role certified for the Software Engineer Intern, demonstrating proficiency in database, python, and problem-solving.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={quicksand.className}>
        <ToastContainer />
        <main className="min-h-screen relative mx-auto px-4 sm:px-6 md:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] text-white">
          <Navbar />
          {children}
          <ScrollToTop />
        </main>
        <Footer />
      </body>
      <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM} />
    </html>
  );
}
