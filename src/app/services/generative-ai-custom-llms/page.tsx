import type { Metadata } from "next";
import GenerativeAIClient from "./GenerativeAIClient";

const TITLE = "Custom Generative AI & LLM Development Services | Spaciva AI";
const DESCRIPTION =
  "What custom generative AI and LLM development includes, what it costs to build and run, and how to keep client data private. Fixed price, and you own the code.";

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
