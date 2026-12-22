import { Poppins } from "next/font/google";

/** The merchant and payout cards are set in Poppins in the product screens. */
export const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", preload: false });
