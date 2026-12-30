import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";

const TITLE = "WhatsApp Business API Cost: Rates and Fees | Spaciva AI";
const DESCRIPTION =
  "What the WhatsApp Business API costs after the 1 October 2026 change: Meta's rates for the US, UK, UAE and India, provider fees, and a worked monthly bill.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/whatsapp-business-api-cost",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/whatsapp-business-api-cost",
    siteName: "Spaciva AI",
    images: ["/opengraph-image"],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const META_PRICING = "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing";
const META_RATES = "https://whatsappbusiness.com/products/platform-pricing/";

const DATA: GuideData = {
  slug: "whatsapp-business-api-cost",
  headline: "What the WhatsApp Business API costs since October 2026",
  description: DESCRIPTION,
  intro:
    "Meta started charging for customer service replies again on 1 October 2026. Here's what each message costs now, how to work out your own monthly bill, and what other companies may add on top.",
  published: "2026-12-30",
  sections: [
    {
      heading: "How much does the WhatsApp Business API cost?",
      body: (
        <>
          <p>Meta charges for each message your business delivers. The price depends on the type of message and the customer&apos;s country code. On 30 December 2026, a customer service reply cost $0.0034 to a US number, £0.0159 to a UK number, AED 0.0576 to a UAE number, and ₹0.115 to an Indian number. The first 1,000 replies a month are free for each business number.</p>
          <p>Messages from customers to you are free of Meta charges. You may also pay a provider for access, and someone to build and look after any automation. The rules here come from <a href={META_PRICING} target="_blank" rel="noreferrer">Meta&apos;s developer pricing page</a>.</p>
        </>
      ),
    },
    {
      heading: "What changed on 1 October 2026",
      body: (
        <>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>Replies are charged again.</strong> Meta calls these service messages. They had been free since November 2024. Each business number now gets 1,000 free a month, and unused ones don&apos;t roll over.</li>
            <li><strong>Order updates sent during a chat are charged too.</strong> These are utility templates. They had been free when sent within 24 hours of a customer&apos;s message.</li>
            <li><strong>You need a payment method on file.</strong> Without one, Meta stops delivering your replies once the free 1,000 are used.</li>
          </ul>
          <p>Eligible government bodies and non-profits keep free service messages until 31 December 2027.</p>
          <p>Be careful with older articles. When we checked on 30 December 2026, even <a href={META_RATES} target="_blank" rel="noreferrer">Meta&apos;s own sales page</a> still said service messages were free. The rate selector on the same page shows a charge for them.</p>
        </>
      ),
    },
    {
      heading: "Meta's rates for the US, UK, UAE and India",
      body: (
        <>
          <p>These are Meta&apos;s list prices for one delivered message, read from its <a href={META_RATES} target="_blank" rel="noreferrer">public rate selector</a> on 30 December 2026.</p>
          <PlainTable
            head={["Message type", "US", "UK", "UAE", "India"]}
            rows={[
              ["Marketing: offers, cart reminders", "Not delivered", "£0.0458", "AED 0.2115", "₹0.8631"],
              ["Utility: order and account updates", "$0.0034", "£0.0159", "AED 0.0576", "₹0.115"],
              ["Authentication: login codes", "$0.0034", "£0.0159", "AED 0.0576", "₹0.115"],
              ["Service: replies after the free 1,000", "$0.0034", "£0.0159", "AED 0.0576", "₹0.115"],
            ]}
          />
          <p>Meta&apos;s selector lists $0.025 for marketing messages to North America, but WhatsApp <a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/marketing-templates/per-user-limits" target="_blank" rel="noreferrer">doesn&apos;t currently deliver marketing templates to US numbers</a>. If US promotions are your main goal, use another channel.</p>
          <p>The customer&apos;s country sets the rate, wherever your business is based. High volumes can bring lower prices, but only for utility and authentication messages. Very large senders may also pay a higher rate for login codes sent to some countries outside their own, including India and the UAE.</p>
        </>
      ),
    },
    {
      heading: "What changes on 1 January 2027",
      body: (
        <>
          <p>Meta can change prices on the first day of each quarter, with at least a month&apos;s notice for a new rate. The next rate cards start on 1 January 2027. In the changes Meta lists for that date:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li>Messages to India get cheaper on accounts billed in dollars. The rupee price for messages to India stays the same.</li>
            <li>Accounts billed in rupees pay more for messages to every other country.</li>
            <li>No change is listed for US, UK, or UAE customers on accounts billed in dollars, pounds, or dirhams, so the table above should still apply.</li>
          </ul>
          <p><strong>If Meta bills your business in India directly, check your billing currency.</strong> Meta says it will stop delivering messages from those customers&apos; accounts on 1 January 2027 if they haven&apos;t moved to rupees. If you use a provider, ask them to confirm yours.</p>
        </>
      ),
    },
    {
      heading: "How to estimate your monthly bill",
      body: (
        <>
          <ol className="list-decimal pl-6 space-y-2 mb-5">
            <li>Count last month&apos;s outgoing messages by type and by customer country.</li>
            <li>Take 1,000 off the replies for each business number.</li>
            <li>Take off anything sent in a free window from an ad, explained below.</li>
            <li>Multiply what&apos;s left by the rate for that type and country.</li>
            <li>Add your provider&apos;s fees, any AI usage, and support.</li>
          </ol>
          <p>Here&apos;s an example with <strong>made-up volumes</strong>: a shop with one number and only UK customers.</p>
          <PlainTable
            head={["Example month", "Sent", "Charged", "Rate", "Cost"]}
            rows={[
              ["Order updates", "2,000", "2,000", "£0.0159", "£31.80"],
              ["Replies to customers", "3,000", "2,000", "£0.0159", "£31.80"],
              ["Marketing messages", "1,000", "1,000", "£0.0458", "£45.80"],
              ["Meta total", "6,000", "5,000", "", "£109.40"],
            ]}
          />
          <p>The same volumes would cost AED 441.90 in the UAE and ₹1,323.10 in India. In the US, the updates and replies would come to $13.60, with no marketing sent. Check whether tax is added to your bill.</p>
          <p>Notice that 1,000 marketing messages cost more than 2,000 order updates. For most budgets, that&apos;s the first number to question.</p>
        </>
      ),
    },
    {
      heading: "The extra fees to ask about",
      body: (
        <>
          <p>Many businesses reach the API through a provider, and each one charges differently. Two published examples, both checked on 30 December 2026:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><a href="https://www.twilio.com/en-us/whatsapp/pricing" target="_blank" rel="noreferrer">Twilio</a> adds $0.005 to every message, in or out, and $0.001 for each one that fails. For US customers, that&apos;s more than Meta&apos;s own fee for a reply.</li>
            <li><a href="https://360dialog.com/pricing" target="_blank" rel="noreferrer">360dialog</a> lists plans from €49 a month for each number, plus Meta&apos;s fees.</li>
          </ul>
          <p>A per-message fee suits low volumes. A flat fee tends to win as you grow, so work out both with your own numbers. Ask any provider whether they mark up Meta&apos;s rates, charge for incoming messages, or charge for each staff login.</p>
          <p>AI has its own cost. If you connect your own AI tool, its replies count as service messages, and you pay the AI company separately. Meta&apos;s own Business Agent is priced by usage, which Meta estimates at about 4 to 5 US cents a message. The free 1,000 and the free ad window don&apos;t apply to it.</p>
          <p>Then there&apos;s the build and the upkeep. We quote builds as a fixed price in writing. The first month of monitoring is included, and <Link href="/services/ai-monitoring-maintenance">monthly monitoring plans</Link> start at $249.</p>
        </>
      ),
    },
    {
      heading: "Six ways to lower the bill",
      body: (
        <>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>Send one full reply.</strong> Four short messages cost four times as much as one.</li>
            <li><strong>Keep offers out of order updates.</strong> Meta <a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization" target="_blank" rel="noreferrer">treats a mixed message as marketing</a>. At the rates above, that costs nearly three times as much in the UK and over seven times as much in India.</li>
            <li><strong>Answer ad enquiries within 24 hours.</strong> When someone messages you from a click-to-WhatsApp ad on their phone, your reply can open a free window of up to 7 days. You still pay for the ad.</li>
            <li><strong>Drop messages nobody needs.</strong> Does every order need four updates? Email may do for some of them.</li>
            <li><strong>Send fewer, better-aimed offers.</strong> <Link href="/services/crm-automation">Clean customer records</Link> help you skip people who&apos;ve already bought or lost interest.</li>
            <li><strong>Use fixed rules for simple questions.</strong> &quot;Where&apos;s my order?&quot; may only need a lookup. Our guide to <Link href="/guides/automation-vs-ai-agent">automation versus an AI agent</Link> shows how to tell.</li>
          </ul>
        </>
      ),
    },
    {
      heading: "When not to pay for the API",
      body: (
        <>
          <p>If one or two people can answer every message by hand, start with the WhatsApp Business app. It&apos;s <a href="https://whatsappbusiness.com/products/business-app-get-started/" target="_blank" rel="noreferrer">free to download</a>. If you only need a shared inbox and simple menus, a ready-made tool will probably cost less than hiring us.</p>
          <p>A custom build makes sense when replies depend on live information, such as stock, bookings, or orders, and staff spend hours looking it up. <Link href="/industries/retail-ecommerce">Retail and online shops</Link> answering &quot;where&apos;s my order?&quot; are a good example. Work out the message bill first. If it&apos;s more than the time you&apos;d save, don&apos;t build it.</p>
        </>
      ),
    },
  ],
  service: {
    label: "WhatsApp Automation",
    href: "/services/whatsapp-automation",
    pitch: "Order updates, support replies, and lead capture on the official API, with the running cost worked out before you commit.",
  },
  faqs: [
    { q: "Is the WhatsApp Business API free?", a: "No. Each business number gets 1,000 free service messages a month, which are replies sent within 24 hours of a customer's last message. After that, Meta charges for each reply. Marketing, utility, and authentication messages are charged from the first one, unless they're sent in a free window opened by a click-to-WhatsApp ad." },
    { q: "Does Meta charge for messages customers send to me?", a: "No. Meta charges only for messages your business delivers. Some providers charge for incoming messages as well, so check their price list. Twilio, for example, charges $0.005 for each message in either direction, as checked on 30 December 2026." },
    { q: "Do chatbot replies cost more than replies from a person?", a: "Not in Meta's message fee, if you use your own chatbot. Both count as service messages. You'll also pay for the chatbot or AI model itself. Meta's own Business Agent is different: it's charged by usage and has no free monthly allowance." },
    { q: "Where can I find the current WhatsApp rates for my country?", a: "Use the rate selector on Meta's WhatsApp Business pricing page, or the rate cards on its developer pricing page. Choose the customer's country, your billing currency, and the message type. Check again before 1 January, 1 April, 1 July, and 1 October, because those are the dates Meta can change prices." },
  ],
  ctaHeading: "Get your WhatsApp bill worked out first",
  ctaBody: "Bring last month's message counts to a 30-minute call. We'll estimate the running cost with you, and tell you if a ready-made tool would do the job.",
};

export default function WhatsAppBusinessApiCostPage() {
  return <GuideArticle data={DATA} />;
}
