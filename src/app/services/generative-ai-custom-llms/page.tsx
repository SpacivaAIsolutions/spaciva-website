import type { Metadata } from "next";
import GenerativeAIClient from "./GenerativeAIClient";

const TITLE = "Custom Generative AI & LLM Development Services | Spaciva AI";
const DESCRIPTION =
  "Custom generative AI built on your own data: model choice, retrieval, fine-tuning, testing, private hosting. Fixed price in writing, and you own the code.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/services/generative-ai-custom-llms",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/services/generative-ai-custom-llms",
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

export default function GenerativeAIPage() {
  return <GenerativeAIClient />;
}
