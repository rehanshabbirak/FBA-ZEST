export type Stat = {
  key: "ukSales" | "usSales" | "acos" | "brands";
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
};

export const agencyStats: Stat[] = [
  {
    key: "ukSales",
    value: 242,
    prefix: "+",
    suffix: "%",
    label: "Monthly sales, one UK account, Dec 2023 to May 2024",
  },
  {
    key: "usSales",
    value: 38,
    prefix: "+",
    suffix: "%",
    label: "Monthly sales, one US account, Feb to Mar 2024",
  },
  {
    key: "acos",
    value: 43,
    prefix: "−",
    suffix: "%",
    label: "ACOS, one supplements account",
  },
  {
    key: "brands",
    value: 30,
    suffix: "+",
    label: "Brands worked with",
  },
];
