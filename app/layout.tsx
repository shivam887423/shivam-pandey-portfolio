import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shivam Pandey | BI & Data Consultant",
  description:
    "Shivam Pandey — Power BI, Microsoft Fabric, data analytics, automation and business intelligence consulting.",
  keywords: ["Shivam Pandey", "Power BI", "Microsoft Fabric", "Business Intelligence", "Data Analytics"],
  openGraph: {
    title: "Shivam Pandey | BI & Data Consultant",
    description: "Turning data into decisions.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
