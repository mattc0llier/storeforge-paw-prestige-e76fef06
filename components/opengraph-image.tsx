import { ImageResponse } from "next/og";
import { storeConfig } from "lib/storefront";
import LogoIcon from "./icons/logo";
import { join } from "path";
import { readFile } from "fs/promises";

export type Props = {
  title?: string;
};

export default async function OpengraphImage(
  props?: Props,
): Promise<ImageResponse> {
  const { title } = {
    ...{
      title: storeConfig.name,
    },
    ...props,
  };

  const file = await readFile(join(process.cwd(), "./fonts/Inter-Bold.ttf"));
  const font = Uint8Array.from(file).buffer;

  return new ImageResponse(
    (
      <div tw="flex h-full w-full flex-col justify-between bg-[#F5F5DC] px-20 py-16">
        <div tw="flex items-center">
          <div tw="flex h-[108px] w-[108px] items-center justify-center rounded-[30px] border border-[#B7C7E4] bg-white">
            <LogoIcon
              width="44"
              height="39"
              aria-label="Store logo"
              style={{ color: "#0047AB" }}
            />
          </div>
          <div tw="ml-6 flex flex-col">
            <span
              tw="text-[20px] font-bold uppercase text-[#0047AB]"
              style={{ letterSpacing: "0.35em" }}
            >
              {storeConfig.name}
            </span>
            <span tw="mt-2 text-[26px] text-[#333333]">
              {storeConfig.tagline}
            </span>
          </div>
        </div>
        <div tw="flex max-w-[960px] flex-col">
          <p tw="text-[78px] leading-[1.05] font-bold text-[#333333]">
            {title}
          </p>
          <p tw="mt-5 text-[28px] leading-[1.3] text-[#6B8E23]">
            {storeConfig.description}
          </p>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "Inter",
          data: font,
          style: "normal",
          weight: 700,
        },
      ],
    },
  );
}
