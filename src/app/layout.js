import { Geist } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";

const geist = Geist({ subsets: ["latin"] });

export const metadata = {
  title: "Xem Phim Online - Phim Mới HD Vietsub",
  description: "Xem phim online chất lượng cao, phim mới cập nhật liên tục, phim bộ, phim lẻ, phim chiếu rạp vietsub HD",
  keywords: "xem phim, phim online, phim hd, phim vietsub, phim mới",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body className={geist.className}>
        {children}
        <Footer />
      </body>
    </html>
  );
}
