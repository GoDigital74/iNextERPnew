import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";
import { TrustedLogos } from "@/components/sections/TrustedLogos";
import { getClientLogos } from "@/lib/clientLogos";
import { CalendlyPopup } from "@/components/sections/CalendlyPopup";
import { HomeNewTabLinks } from "@/components/sections/HomeNewTabLinks";
import { client } from "@/sanity/lib/client";
import type { ResourcePost } from "@/components/sections/Resources";

// Below-the-fold sections: code-split into their own chunks so the heavy
// libraries they pull in (framer-motion, embla-carousel, lenis) don't sit in
// the same bundle as the above-the-fold Hero/Navbar JS. Still SSR'd (ssr
// defaults to true), so content and SEO are unaffected — only the JS
// delivery is split up.
const ProblemSection = dynamic(() =>
  import("@/components/sections/ProblemSection").then((m) => m.ProblemSection)
);
const DashboardShowcase = dynamic(() =>
  import("@/components/sections/DashboardShowcase").then((m) => m.DashboardShowcase)
);
const Comparison = dynamic(() =>
  import("@/components/sections/Comparison").then((m) => m.Comparison)
);
const Integrations = dynamic(() =>
  import("@/components/sections/Integrations").then((m) => m.Integrations)
);
const ModulesGrid = dynamic(() =>
  import("@/components/sections/ModulesGrid").then((m) => m.ModulesGrid)
);
const Statistics = dynamic(() =>
  import("@/components/sections/Statistics").then((m) => m.Statistics)
);
const Resources = dynamic(() =>
  import("@/components/sections/Resources").then((m) => m.Resources)
);
const PricingPlans = dynamic(() =>
  import("@/components/sections/PricingPlans").then((m) => m.PricingPlans)
);
const FaqAndCta = dynamic(() =>
  import("@/components/sections/FaqAndCta").then((m) => m.FaqAndCta)
);

// Revalidate periodically so Trusted Logos edits in Sanity Studio show up
// without a full redeploy (this page is otherwise statically generated).
export const revalidate = 300;

const RESOURCE_POSTS_QUERY = `*[_type == "post"] | order(publishedAt desc)[0...4] {
  _id,
  title,
  slug,
  mainImage,
  category,
  author,
  publishedAt
}`;

const title = "iNextERP: ERP, POS & GST Billing Software for India";
const description = "Explore ERP software for retail and wholesale in India. Manage POS billing, GST invoices, inventory and accounting with iNextERP. Book a free demo.";
const site = "https://www.inexterpsolutions.com/";
const image = site + "dashboard/erp-dashboard.webp";
export const metadata: Metadata = {
  title: {absolute: title}, description, alternates: {canonical: site},
  openGraph: {title, description, url:site, type:"website", siteName:"iNextERP",
    locale:"en_IN", images:[{url:image,alt:"iNextERP desktop and mobile dashboards"}]},
  twitter: {card:"summary_large_image",title,description,images:[image]},
};

const graph = {
  "@context":"https://schema.org",
  "@graph":[
    {"@type":"Organization","@id":site+"#organization",name:"iNextERP Solutions",url:site,logo:site+"logo.webp",email:"sales@inexterpsolutions.com"},
    {"@type":"SoftwareApplication",name:"iNextERP",applicationCategory:"BusinessApplication",url:site+"products/erp-software",publisher:{"@id":site+"#organization"}}
  ]
};

export default async function Home() {
  const [clientLogos, resourcePosts] = await Promise.all([
    getClientLogos(),
    client.fetch<ResourcePost[]>(RESOURCE_POSTS_QUERY),
  ]);

  return (
    <div className="relative min-h-screen flex flex-col selection:bg-primary-500 selection:text-white">
      <HomeNewTabLinks />
      <CalendlyPopup />
      <main className="flex-1 flex flex-col w-full overflow-hidden">
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph)}} />
        <Hero />
        <TrustedLogos logos={clientLogos} showHeading={false} />
        <ProblemSection />
        <DashboardShowcase />
        <Comparison />
        <Integrations />
        <ModulesGrid />
        <section className="section-container py-12 text-center">
          <h2 className="text-3xl font-bold text-ink-900">ERP by industry</h2>
          <p className="mx-auto mt-3 max-w-2xl text-ink-700">See how iNextERP connects GST billing, stock and accounts across stores, warehouses and production teams in India.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {Object.entries({"retail":"Retail","wholesale-distribution":"Wholesale & distribution","manufacturing":"Manufacturing","apparel-garment":"Apparel & garments"}).map(([slug,label]) =>
              <a key={slug} href={"/industries/"+slug+"-erp-software"} className="rounded-xl border border-ink-150 px-5 py-3 font-semibold text-brand-700 hover:bg-brand-50">{label} ERP</a>)}
          </div>
        </section>
        <Statistics />
        <Resources posts={resourcePosts} />
        <PricingPlans />
        <FaqAndCta />
      </main> 
    </div>
  );
}
