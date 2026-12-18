import Image from "next/image";
import { siteData } from "@/data/site-data";

/** Pure CSS visual used when WebGL is unavailable, while the 3D scene loads, and during prerendering. */
export default function OrbFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center" aria-hidden="true">
      <div className="absolute inset-[10%] rounded-full border border-brand-cyan/15" />
      <div className="absolute inset-[2%] animate-orbit rounded-full border border-dashed border-brand-electric/30" />
      <div className="absolute inset-[24%] rounded-full bg-[radial-gradient(circle_at_30%_25%,#e7eefb,#246bce_45%,#070b13_85%)] shadow-[0_0_90px_-12px_rgba(57,139,255,0.55)]" />
      <div className="relative h-[40%] w-[40%] overflow-hidden rounded-full">
        <Image src={siteData.brand.logo} alt="" fill priority sizes="240px" className="object-cover" />
      </div>
    </div>
  );
}
