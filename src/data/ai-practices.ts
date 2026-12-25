export type AiPractice = {
  title: string;
  body: string;
  seenIn: string;
};

export const aiPractices: AiPractice[] = [
  {
    title: "Builder models and analyst models",
    body: "Remote models see only the schema and write the reports, charts, and adapters. Local models run those reports and explain the results. Private data never leaves the machine, and no model reads a table directly.",
    seenIn: "mynarch",
  },
  {
    title: "Deterministic first, LLM second",
    body: "Facts are stored before anything is scored, and scoring is plain arithmetic that can be re-run and compared across versions. The model writes the brief on top of that; it doesn't decide what's true.",
    seenIn: "neglect detector",
  },
  {
    title: "Agents that work overnight",
    body: "An always-on worker runs scheduled agents — an overnight dev agent, research jobs, browser checks. They draft and open pull requests. They never send, merge, or deploy.",
    seenIn: "parrot scoring",
  },
  {
    title: "Spec, plan, build, review",
    body: "Every feature starts as a written design, becomes a step-by-step plan, gets built by subagents, and is reviewed by a different model than the one that wrote it. Project context files keep fresh sessions from re-deriving the basics.",
    seenIn: "every repo",
  },
  {
    title: "Generation that corrects itself",
    body: "Describe the data you want in plain English and the model drafts the connector, runs it, reads the runtime error, and fixes its own work until the pipeline returns data.",
    seenIn: "json viz",
  },
  {
    title: "Local generative media",
    body: "Music generation, stem splitting, and video assembly run on a single Mac with open models. The tools do the busywork; a person still picks the tracks, fixes the bad spots, and mixes.",
    seenIn: "desk side records",
  },
];
