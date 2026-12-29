import type { Metadata } from "next";
import DataWarehousingClient from "./DataWarehousingClient";

const TITLE = "Data Warehousing & ETL Pipeline Development | Spaciva AI";
const DESCRIPTION =
  "We build and run the pipelines and warehouse behind your data. Fixed price for the build, a named engineer afterwards, and you own all of it.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/services/data-warehousing-etl",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/services/data-warehousing-etl",
    siteName: "Spaciva AI",
    images: ["/opengraph-image"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function DataWarehousingPage() {
  return <DataWarehousingClient />;
}
