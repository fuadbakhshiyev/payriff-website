import Image from "next/image";
import { Layer } from "@/components/ui/asset";
import { Cursor } from "../cursor";
import css from "./delivery.module.css";

const dir = "/solutions/delivery-paylink";

/** 350×402: the location picker with a pointer that presses on the pin. */
export function LocationPicker() {
  return (
    <div role="img" aria-label="Map with a pin marking the delivery address" className="relative h-full w-full">
      <Image src={`${dir}/location.webp`} alt="" fill sizes="350px" />
      <span className={`${css.ripple} absolute top-[203px] left-[128px] size-16 rounded-full bg-brand`} />
      <span className={`${css.pointer} absolute top-[262px] left-[134px] h-[49px] w-[112px]`}>
        <Cursor className="absolute top-[21px] left-0 size-[25px] -scale-x-100 rotate-[-61.65deg]!" />
        <span className="absolute top-0 left-3.5 rounded-full bg-brand px-[8px] py-[5.4px] text-[10.9px]/[13px] font-medium whitespace-nowrap text-white">
          Choose address
        </span>
      </span>
    </div>
  );
}

/** Vector turned around the centre of its Figma bounding box. */
function Turned({
  box: [left, top, width, height],
  size: [w, h],
  transform,
  children,
}: {
  box: [number, number, number, number];
  size: [number, number];
  transform: string;
  children: React.ReactNode;
}) {
  return (
    <span className="absolute flex items-center justify-center" style={{ left, top, width, height }}>
      <span className="relative block shrink-0" style={{ width: w, height: h, transform }}>
        {children}
      </span>
    </span>
  );
}

const side = { box: [318.18, 220.96, 403.14, 352.05], size: [397.58, 141.83], transform: "rotate(-143.12deg) scaleY(-1)" } as const;

/** 630×481: a courier rides up the road past the Payriff marker. */
export function DeliveryRoad() {
  return (
    <div role="img" aria-label="Courier on a bicycle riding to the delivery address" className="relative h-full w-full">
      <Turned box={[...side.box]} size={[...side.size]} transform={side.transform}>
        <Layer src={`${dir}/side-road.svg`} className="inset-[-8.49%_-4.01%_-8.55%_-3.02%]" />
      </Turned>
      <Turned box={[-92.47, -80.59, 821.29, 664.21]} size={[923.66, 137.38]} transform="rotate(-36.88deg)">
        <span className="absolute inset-0 border-12 border-[#c5d7e1] bg-white" />
      </Turned>
      <Turned box={[-34.67, -39.38, 746.72, 542.53]} size={[928, 5]} transform="rotate(-36deg)">
        <Layer src={`${dir}/dash-main.svg`} className="inset-0" />
      </Turned>
      <span className={`${css.courier} absolute top-[331.5px] left-[-70.6px] h-[169.3px] w-[160px]`}>
        <span className={`${css.bump} absolute inset-0`}>
          <Layer src={`${dir}/courier.svg`} className="inset-0" />
        </span>
      </span>
      <Turned box={[...side.box]} size={[...side.size]} transform={side.transform}>
        <Layer src={`${dir}/side-fill.svg`} className="inset-0" />
      </Turned>
      <Turned box={[393.52, 296.44, 307.67, 238.72]} size={[394.4, 5]} transform="rotate(-142.19deg)">
        <Layer src={`${dir}/dash-side.svg`} className="inset-0" />
      </Turned>
      <Turned box={[519.75, 153.81, 106.66, 82]} size={[94.1, 54.33]} transform="rotate(19deg)">
        <Layer src={`${dir}/shadow.svg`} className="inset-0" />
      </Turned>
      <Turned box={[500.75, 96.81, 32.91, 117.69]} size={[38, 98.69]} transform="rotate(30deg) skewX(30deg) scaleY(0.87)">
        <Layer src={`${dir}/marker.svg`} className="inset-[0_0_-1.5%_0]" />
      </Turned>
    </div>
  );
}
