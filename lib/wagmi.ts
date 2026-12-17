import { http, createConfig } from "wagmi";
import { flare, flareTestnet, songbirdTestnet } from "viem/chains";
import { injected } from "wagmi/connectors";

/** Flare mainnet */
export const FLARE = flare;
/** Coston2 */
export const COSTON2 = flareTestnet;
/** Coston (Songbird testnet) */
export const COSTON = songbirdTestnet;

export const config = createConfig({
  chains: [FLARE, COSTON2, COSTON],
  connectors: [injected()],
  transports: {
    [FLARE.id]: http(FLARE.rpcUrls.default.http[0]),
    [COSTON2.id]: http(COSTON2.rpcUrls.default.http[0]),
    [COSTON.id]: http(COSTON.rpcUrls.default.http[0]),
  },
  ssr: true,
});

declare module "wagmi" {
  interface Register {
    config: typeof config;
  }
}
