import Image from "next/image";
import Form from "next/form";
import Link from "next/link";
import { ArrowDown, ArrowRight, Search } from "lucide-react";
import { getProductsBySubSeries } from "@/data/products";
import { IceTouchPreview } from "./ice-touch-preview";

export async function Hero() {
  const plates = await getProductsBySubSeries("icetouch");
  const finishes = plates.flatMap(({ color, image, category, slug }) =>
    color ? [{ ...color, image, href: `/produktet/${category}/${slug}` }] : [],
  );

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[#e6d7c2] text-[#201e1b]"
    >
      <Image
        src="/home/ambient.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[83%_center] md:object-[68%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#faf7f1]/95 via-[#faf7f1]/80 to-transparent md:bg-linear-to-r md:via-[#faf7f1]/70 md:via-36% md:to-70%" />
      <div className="container-page grid items-center gap-8 py-8 md:min-h-[clamp(28rem,37vw,36rem)] md:grid-cols-[52%_34%] md:gap-0 md:py-14">
        <div>
          <h1
            id="hero-title"
            className="font-heading text-[clamp(2rem,9.7vw,3.8rem)] leading-[1.04] font-bold tracking-[-0.055em] md:text-[clamp(2.4rem,5vw,4.3rem)]"
          >
            Pajisje dhe
            <br />
            instalime elektrike.
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[#49453f] lg:mt-5 lg:text-lg">
            Nga zgjedhja e pajisjeve Gewiss dhe Marlanvil deri te instalimi në
            shtëpi, biznes apo industri.
          </p>
          <Form
            action="/produktet"
            role="search"
            className="mt-6 flex h-14 max-w-lg items-center gap-2 rounded-xl bg-white p-1.5 pl-4 shadow-[0_4px_18px_#50381712] ring-1 ring-black/10 focus-within:ring-2 focus-within:ring-orange-600 lg:mt-8 lg:h-16"
          >
            <Search className="size-5 text-neutral-500" />
            <input
              type="search"
              name="q"
              aria-label="Kërko me emër ose kod"
              placeholder="Emri ose kodi i produktit"
              className="min-w-0 flex-1 px-1 text-base outline-none placeholder:text-neutral-500"
            />
            <button
              aria-label="Kërko"
              className="flex h-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#fa892a] px-3 font-semibold hover:bg-orange-300 lg:px-5"
            >
              <span className="hidden sm:inline">Kërko</span>
              <ArrowRight className="size-5" />
            </button>
          </Form>
          <div className="mt-4 flex items-center gap-6 text-sm font-semibold sm:gap-8">
            <Link
              href="/produktet"
              className="inline-flex items-center gap-2 py-2 hover:underline"
            >
              Katalogu i plotë <ArrowRight className="size-4" />
            </Link>
            <Link
              href="#projekte"
              className="inline-flex items-center gap-2 py-2 hover:underline"
            >
              Projektet tona <ArrowDown className="size-4" />
            </Link>
          </div>
        </div>
        {finishes.length > 0 && <IceTouchPreview finishes={finishes} />}
      </div>
    </section>
  );
}
