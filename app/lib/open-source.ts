export type Contribution = {
  project: string;
  about: string;
  change: string;
  before: string;
  after: string;
  url: string;
};

// Timings come from the linked pull requests. All were in review on 31 December 2026.
export const inReview: Contribution[] = [
  { project: "SHAP", about: "Explains model predictions", change: "Explaining a model with 100 features", before: "62.7 s", after: "1.4 s", url: "https://github.com/shap/shap/pull/5521" },
  { project: "TorchMetrics", about: "Metrics for PyTorch", change: "Kendall rank correlation", before: "8.3 s", after: "48 ms", url: "https://github.com/Lightning-AI/torchmetrics/pull/3889" },
  { project: "Fairlearn", about: "Checks models for unfairness", change: "Fairness metrics on a million rows", before: "8.4 s", after: "0.86 s", url: "https://github.com/fairlearn/fairlearn/pull/1923" },
  { project: "Rollup", about: "JavaScript bundler", change: "Bundling the whole AWS EC2 client", before: "9.1 s", after: "1.1 s", url: "https://github.com/rollup/rollup/pull/6864" },
  { project: "node-postgres", about: "PostgreSQL client for Node.js", change: "50,000 queued queries", before: "3.5 s", after: "1.0 s", url: "https://github.com/brianc/node-postgres/pull/3921" },
  { project: "Astronomer Cosmos", about: "Runs dbt projects in Airflow", change: "Building a DAG from 2,000 dbt models", before: "4.0 s", after: "2.0 s", url: "https://github.com/astronomer/astronomer-cosmos/pull/3317" },
];

export const mergedUrl = "https://github.com/pulls?q=is%3Apr+is%3Amerged+author%3Ayoussef061204+-user%3Ayoussef061204";
