export type AccountResult = {
  account: string;
  period: string;
  change: string;
  metric: string;
  detail: string;
};

// Figures come from Amazon reports and account tracking sheets. Keep the
// period with every number, and don't add a result without a source report.
export const accountResults: AccountResult[] = [
  {
    account: "UK consumer brand",
    period: "December 2023 to May 2024",
    change: "+242%",
    metric: "Monthly sales",
    detail:
      "Sales went from £78K to £268K a month. Conversion rate rose from 14.95% to 18.67%.",
  },
  {
    account: "US consumer brand",
    period: "February to March 2024",
    change: "+38%",
    metric: "Monthly sales",
    detail:
      "Sales went from $69.3K to $95.7K in one month, while TACOS fell from 11.6% to 9.3%.",
  },
  {
    account: "Supplements brand",
    period: "A 36-day period vs a later 31-day period",
    change: "−43%",
    metric: "ACOS",
    detail:
      "ACOS fell from 74% to 42%. Ad spend per day dropped 41% while ad sales per day rose 5%.",
  },
];

// Named with the client's permission. The figures were given by our own team,
// so this is our summary of the work, not a quote from the client.
export const namedResult = {
  client: "Unity Brands Group",
  brands: ["Ellora Farms", "aletà"],
  change: "+15%",
  metric: "Sales in four months",
  points: [
    "Made the olive oil line more profitable",
    "Launched a range of balsamic vinegar products",
  ],
};
