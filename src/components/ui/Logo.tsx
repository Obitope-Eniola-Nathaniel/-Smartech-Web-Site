import Image from "next/image";
import { business } from "../../../content/business";
// The prepared logo, built by scripts/prepare-images.mjs.
import mark from "../../../public/images/brand/logo-mark.png";

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <Image src={mark} alt="" className="h-10 w-auto lg:h-12" sizes="60px" priority />
      <span className="font-heading leading-none">
        <span className="block text-[15px] font-bold tracking-tight text-blue-700 sm:text-[17px]">
          {business.shortName}
        </span>{" "}
        <span className="mt-1 block text-[10.5px] font-semibold tracking-[0.32em] text-muted">SERVICES</span>
      </span>
    </span>
  );
}
