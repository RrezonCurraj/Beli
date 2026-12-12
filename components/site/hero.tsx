import { ArrowRight, ArrowDown } from "lucide-react";
import { getProductsBySubSeries } from "@/data/products";
import { LinkButton } from "@/components/site/link-button";
import { IceTouchPreview } from "./ice-touch-preview";

export async function Hero() {
  const plates = await getProductsBySubSeries("icetouch");
  const finishes = plates.flatMap(({ color, image, category, slug }) =>
    color ? [{ ...color, image, href: `/produktet/${category}/${slug}` }] : [],
  );

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[#e6e5e1] text-[#191c20]"
    >
      {/* Light falling across the wall behind the glass plate. */}
      <div
        aria-hidden="true"
        className="absolute -inset-10 -z-10 blur-xl"
        style={{
          background: `linear-gradient(124deg, transparent 52%, #77716635 52% 57%, transparent 57% 77%, #726d6438 77%),
            linear-gradient(23deg, #827d752e 32%, transparent 32% 66%, #827d752e 66% 70%, transparent 70%),
            linear-gradient(120deg, #fffefb, #e5e2da)`,
        }}
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#f8f8f6] to-transparent to-70% md:bg-linear-to-r md:to-65%" />
      <div className="container-page grid items-center gap-9 pt-10 pb-7 sm:gap-10 sm:pt-12 md:min-h-[clamp(32rem,46vw,42rem)] md:grid-cols-[55fr_45fr] md:gap-0 md:py-16">
        <div className="text-center md:text-left">
          <h1
            id="hero-title"
            className="font-heading text-[clamp(2rem,9.7vw,3.75rem)] leading-[1.04] font-bold tracking-[-0.055em] md:text-[clamp(2.5rem,5.45vw,4.65rem)]"
          >
            Sisteme elektrike
            <br />
            për çdo hapësirë.
          </h1>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-[#484d51] md:mx-0 md:w-[90%] lg:mt-7 lg:text-lg">
            Projektojmë dhe instalojmë sisteme elektrike për shtëpi, biznese
            dhe industri me produkte Gewiss dhe Marlanvil.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-5 md:justify-start lg:mt-9 lg:gap-x-8">
            <LinkButton
              href="/produktet"
              size="lg"
              className="h-12 gap-2 bg-[#f68a2b] px-3 font-semibold sm:px-4 text-[#191c20] [a]:hover:bg-[#ff9a42] lg:h-13 lg:px-6 lg:text-base"
            >
              <span className="hidden min-[360px]:inline">Shfleto produktet</span>
              <span className="min-[360px]:hidden">Produktet</span>
              <ArrowRight />
            </LinkButton>
            <LinkButton
              href="#projekte"
              variant="link"
              className="h-12 gap-2 px-0 text-current lg:text-base"
            >
              Projektet tona
              <ArrowDown />
            </LinkButton>
          </div>
        </div>
        {finishes.length > 0 && <IceTouchPreview finishes={finishes} />}
      </div>
    </section>
  );
}
