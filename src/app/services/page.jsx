import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { allServices } from "@/data/services";
import { urbanist } from "@/components/fonts";
import ServiceCard from "@/components/services/ServiceCard";

const WHATSAPP_URL = "https://wa.link/zfrbqx";

export const metadata = {
  title: "All Services | Saha Spaces",
  description:
    "Explore all 11 interior design and execution services offered by Saha Spaces.",
};

export default function ServicesPage() {
  return (
    <main
      className={`${urbanist.className} relative min-h-dvh w-full overflow-x-clip bg-neutral-950 pt-28 pb-20 text-white sm:pt-32 sm:pb-24`}
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-1/2 h-80 w-full max-w-4xl -translate-x-1/2 rounded-full bg-amber-500/[0.05] blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* Back link */}
        <Link
          href="/#services"
          className="mb-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-white/60 transition-colors hover:text-white"
        >
          <ArrowLeftIcon className="size-3.5 stroke-2" />
          <span>Back to Home</span>
        </Link>

        {/* Top editorial rule */}
        <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-3.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white/50 sm:mb-12 sm:text-xs">
          <span>Services Directory</span>
          <span>{allServices.length} Services</span>
        </div>

        {/* Heading Row */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-14 lg:flex-row lg:items-end">
          <div>
            <h1 className="text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              All <span className="text-white/40">services</span>
            </h1>
            <p className="mt-3 max-w-lg text-xs leading-relaxed text-white/65 sm:text-sm">
              Every interior craft we handle under one roof — tap the arrow on
              any card to see what we do.
            </p>
          </div>

          <Link
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-2.5 rounded-lg border border-white/15 bg-white py-1.5 pr-1.5 pl-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-950 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Request a Quote</span>
            <span className="flex size-7 items-center justify-center rounded-md bg-neutral-950 text-white transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRightIcon className="size-3.5 stroke-[2.2]" />
            </span>
          </Link>
        </div>

        {/* 2-col Mobile / 3-col Tablet / 4-col Desktop Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {allServices.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          ))}
        </div>
      </div>
    </main>
  );
}
