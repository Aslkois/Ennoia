/**
 * Public project information shared by several pages.
 *
 * Everything here comes from the repository README. Do not add parameter
 * counts, capabilities, benchmarks, release dates or unpublished research.
 */

export const directions = [
  {
    id: 'architecture',
    title: 'Model architecture',
    summary:
      'How the structure of a network, and not only its size, decides how much each parameter and each operation contributes.',
    detail:
      'Two models with the same number of parameters can differ widely in what they can do. This direction looks at which structural choices still matter once a model is trained well, and where a model spends parameters it does not need.',
    questions: ['Which structural choices still matter once a model is trained well?', 'Where does a model spend parameters that it does not need?'],
    evidence: 'Comparisons at matched training and inference compute, against well-tuned baselines, with variance across runs.',
  },
  {
    id: 'computation',
    title: 'Computational efficiency',
    summary:
      'Spending computation where it changes the result: conditional execution, numerical precision and designs that suit real hardware.',
    detail:
      'Most models spend the same computation on every input, however easy it is. This direction covers adaptive computation, lower numerical precision and quantization, and operations that are cheap on actual processors rather than only on paper.',
    questions: ['Can a model learn when an input needs more computation, and can that decision be verified?', 'Where does lower numerical precision begin to cost capability, and on which tasks first?', 'Which operations are cheap in theory but slow on real hardware?'],
    evidence: 'Quality against average and worst-case compute per input, and measurements on named, widely available hardware.',
  },
  {
    id: 'training',
    title: 'Training efficiency',
    summary:
      'Learning more from each training step through the choice, order and reuse of data, and through the optimizer.',
    detail:
      'Training cost is dominated by data passing through a model. This direction asks how much of a typical training run is necessary for a given quality, and when repeating data helps rather than only adding cost.',
    questions: ['How much of a typical training run is necessary for a given quality?', 'When does repeating data help, and when does it only add cost?'],
    evidence: 'Learning curves against total training compute, with the data and settings needed to reproduce them.',
  },
  {
    id: 'inference',
    title: 'Inference optimization',
    summary:
      'Reducing the memory, latency and cost of running a model, especially for long inputs on widely available hardware.',
    detail:
      'A model is trained once and run many times, so the cost of running it decides whether people can use it at all. This direction studies which parts of inference are bound by memory rather than arithmetic, and how memory use can grow more slowly with input length.',
    questions: ['Which parts of inference are bound by memory rather than arithmetic?', 'How much memory does a model need for long inputs, and can that grow more slowly?'],
    evidence: 'Latency, throughput and peak memory on named hardware, alongside the quality of the outputs.',
  },
  {
    id: 'evaluation',
    title: 'Evaluation and reproducibility',
    summary:
      'Measuring capability and its limits honestly, with configurations, baselines and failed experiments recorded so results can be repeated.',
    detail:
      'Efficiency claims mean little without careful measurement of what a model can and cannot do. Results are judged against quality, training and inference cost, memory, latency and throughput together, never against parameter count alone.',
    questions: ['Which evaluations reflect capability rather than familiarity with the test?', 'How should a result report what a model fails at?'],
    evidence: 'Evaluation code and settings released with any reported number, and limitations stated beside results.',
  },
] as const;

/**
 * Released models, newest first. Empty until a model is ready to announce.
 * Names follow the convention in the repository README: Ennoia-[parameter
 * count], with a suffix such as -Base or -Instruct where a variant exists.
 */
export interface ModelRelease {
  name: string;
  /** One sentence on what the release is. */
  summary: string;
  /** Release date, ISO 8601. */
  date?: string;
  /** Published specifications, in groups (see SpecList.astro). Only values that are published. */
  specs?: { title?: string; items: { label: string; value: string; note?: string }[] }[];
  /** Links to the release's documents; each appears only when present. */
  links?: Partial<Record<'card' | 'weights' | 'report' | 'code' | 'evaluations', string>>;
}
export const models: readonly ModelRelease[] = [];

/** The record every experiment is written up against, successful or not. */
export const record = [
  ['hypothesis', 'What is expected to happen, and why'],
  ['configuration', 'Model, data, optimizer and every setting needed to rerun it'],
  ['hardware', 'Devices, memory and wall-clock time'],
  ['baselines', 'Well-tuned comparisons at matched compute'],
  ['measurements', 'Quality, training and inference cost, memory, latency, throughput'],
  ['limitations', 'What the result does not show'],
  ['outcome', 'Including failure'],
] as const;

/** What each model release will document. Nothing here exists yet. */
export const releaseFields = [
  { name: 'Model card', detail: 'Intended use, training data summary, limitations and risks' },
  { name: 'Specifications', detail: 'Parameter count, architecture, context length, numerical formats' },
  { name: 'Research report', detail: 'The experiments behind the design, with their records' },
  { name: 'Weights', detail: 'Downloadable checkpoints and their license' },
  { name: 'Source code', detail: 'Training and inference code in this repository' },
  { name: 'Deployment', detail: 'Hardware requirements and instructions for running the model' },
  { name: 'Evaluations', detail: 'Benchmark results with the code and settings that produced them' },
] as const;

/**
 * Research phases, summarized from the separate research repository. Topics and questions only:
 * no measurements, values or findings are published on the site yet.
 */
export const phases = [
  {
    id: 'phase-0',
    name: 'Phase 0',
    title: 'Architectural research',
    status: 'complete',
    summary:
      'A source-level study of how current open language-model code works, from the mathematics to the hardware, checked with small reproductions.',
    covered: [
      'Autograd, the training step and optimizers',
      'Tokens, embeddings and the output head',
      'The transformer block',
      'Attention and attention kernels',
      'Mixture of experts',
      'State-space models and linear attention',
      'Inference systems',
      'Numerical precision and quantization',
      'Distributed training',
      'Evaluation',
    ],
  },
  {
    id: 'phase-1',
    name: 'Phase 1',
    title: 'Baseline and evaluation infrastructure',
    status: 'complete',
    summary:
      'A conventional dense baseline trained across many seeds to measure run-to-run noise, a modular evaluation suite, and tools that keep different measures of compute apart.',
    covered: [
      'A measurement protocol fixed before any run',
      'A pre-registered baseline and its noise floor',
      'An evaluation suite that new models plug into without changes',
      'Efficiency measurement for training and inference',
      'Prioritised hypotheses for the next phase',
    ],
  },
  {
    id: 'phase-2',
    name: 'Phase 2',
    title: 'Hypotheses at matched compute',
    status: 'next',
    summary:
      'Testing the prioritised hypotheses against the Phase 1 baseline at equal compute. None has been tested yet, and no new architecture has been proposed.',
    covered: [],
  },
] as const;

/** Topics used to group experiments. Each maps to a research direction where one applies. */
export const areas = [
  { id: 'training', label: 'training' },
  { id: 'attention', label: 'attention' },
  { id: 'architecture', label: 'architecture' },
  { id: 'inference', label: 'inference' },
  { id: 'precision', label: 'precision and routing' },
  { id: 'measurement', label: 'measurement' },
] as const;
export type AreaId = (typeof areas)[number]['id'];

export interface Experiment {
  id: string;
  phase: 'phase-0' | 'phase-1';
  area: AreaId;
  title: string;
  /** The question the experiment asks. Results are not published on the site yet. */
  question: string;
  /** Fields of the experiment record, filled only once a record is published. */
  record?: Partial<Record<(typeof record)[number][0], string>>;
}

/** Experiments performed so far, by the question each one asks. */
export const experiments: readonly Experiment[] = [
  {
    id: 'E01',
    phase: 'phase-0',
    area: 'training',
    title: 'Scalar autograd against PyTorch',
    question: 'Does a scalar reverse-mode autograd (micrograd) produce the same gradients as PyTorch, and where does its time go?',
  },
  {
    id: 'E02',
    phase: 'phase-0',
    area: 'training',
    title: 'A hand-written training step',
    question: "Does llm.c's hand-written C forward and backward pass for GPT-2 match PyTorch, and how fast is it on a CPU?",
  },
  {
    id: 'E03',
    phase: 'phase-0',
    area: 'measurement',
    title: 'Seed noise in a small baseline',
    question: 'How much does the validation loss of a small character-level model vary between random seeds, and how noisy is the estimate taken during training?',
  },
  {
    id: 'E04',
    phase: 'phase-0',
    area: 'attention',
    title: 'Tiled attention from the equations',
    question: 'Do the tiled, online-softmax equations behind FlashAttention-2 reproduce exact attention, and how much memory do they save?',
  },
  {
    id: 'E05',
    phase: 'phase-0',
    area: 'architecture',
    title: 'State-space and linear attention forms',
    question: "Are the chunked algorithms of Mamba-2's SSD and Gated DeltaNet equal to their recurrences, and how do they scale on a CPU?",
  },
  {
    id: 'E06',
    phase: 'phase-0',
    area: 'inference',
    title: 'Multi-head latent attention and the KV cache',
    question: "Are DeepSeek-V3's two latent-attention inference paths equivalent, and how many key-value cache bytes do published configurations need?",
  },
  {
    id: 'E07',
    phase: 'phase-0',
    area: 'precision',
    title: 'Load balancing without an auxiliary loss',
    question: "Does the bias-only balancing rule spread work evenly across the experts of DeepSeek-V3's router?",
  },
  {
    id: 'E08',
    phase: 'phase-0',
    area: 'precision',
    title: 'Weight quantization error',
    question: "What reconstruction error do llama.cpp's weight formats leave on GPT-2's weights, and what predicts it?",
  },
  {
    id: 'E09',
    phase: 'phase-0',
    area: 'training',
    title: "Muon's orthogonalization step",
    question: "How close does nanochat's five-step Polar Express iteration get to an orthogonal matrix, and what does it cost?",
  },
  {
    id: 'E10',
    phase: 'phase-0',
    area: 'measurement',
    title: 'Counting FLOPs',
    question: 'Do the analytic FLOP formulas used to report hardware utilization match counts taken operator by operator?',
  },
  {
    id: 'P1',
    phase: 'phase-1',
    area: 'measurement',
    title: 'Dense baseline and noise floor',
    question: 'How much does a conventional dense baseline vary across seeds, what difference can that detect, and which evaluations separate models at this scale?',
  },
];

/** How each statement in the research is labelled. */
export const evidence = [
  { key: 'S', name: 'Source', detail: 'Read in pinned source code, with a permanent link to the line' },
  { key: 'M', name: 'Measured', detail: 'Measured in the research repository, with the raw output committed' },
  { key: 'D', name: 'Derived', detail: 'Worked out on paper, with the derivation shown' },
  { key: 'P', name: 'Reported', detail: 'Reported by a paper or vendor and not reproduced' },
  { key: 'H', name: 'Hypothesis', detail: 'Not tested, and never to be read as a finding' },
] as const;

/** Four measures of compute, reported side by side and never converted into one another. */
export const computeMeasures = [
  { name: 'Analytic FLOPs', detail: 'The multiply-adds the equations require, counted from tensor shapes and the attention mask', role: 'The budget: arms are compared at equal analytic compute' },
  { name: 'Counted FLOPs', detail: "What the framework's operation counter reports", role: 'A cross-check of the matrix multiplications' },
  { name: 'Executed work', detail: 'What a particular kernel actually does, such as skipping masked tiles', role: 'Recorded with the kernel path, not budgeted' },
  { name: 'Wall-clock time', detail: 'Measured on named hardware', role: 'Reported beside compute, never converted into it' },
] as const;

/** Rules every comparison follows. */
export const principles = [
  { title: 'Equal compute', detail: 'Two designs are compared at the same analytic compute, against a well-tuned baseline.' },
  { title: 'Seeds set in advance', detail: 'The number of seeds per arm follows from the measured noise floor and the smallest effect worth detecting, fixed before training.' },
  { title: 'Honest outcomes', detail: 'A result is called no effect only when its whole interval lies within the threshold. Otherwise it is inconclusive at that number of seeds.' },
  { title: 'Named hardware', detail: 'Every timing names its machine. Measurements so far ran on a CPU-only host, so none of them is evidence about GPU performance.' },
] as const;

/** Technical notes under /research/. */
export const notes = [
  {
    slug: 'memory-estimates',
    title: 'Estimating the memory a model needs',
    summary:
      'How much memory a model needs: bytes per parameter for each numerical format, the optimizer state of mixed-precision training, and what the estimate leaves out.',
  },
] as const;
