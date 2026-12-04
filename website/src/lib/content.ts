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

/** The planned tiers exactly as published in the repository README. */
export const family = [
  { name: 'Doxa', tier: 'Lightweight', meaning: 'belief', level: 1 },
  { name: 'Logos', tier: 'Balanced', meaning: 'reason', level: 2 },
  { name: 'Gnosis', tier: 'High-capability', meaning: 'knowledge', level: 3 },
  { name: 'Sophia', tier: 'Flagship', meaning: 'wisdom', level: 4 },
] as const;

/** The fields every experiment write-up records, successful or not. */
export const recordFields = [
  'Hypothesis',
  'Configuration',
  'Hardware',
  'Baselines',
  'Measurements',
  'Limitations',
  'Outcome, including failure',
] as const;

/** Specifications that have not been established for any model. */
export const unsetFields = ['Parameter count', 'Architecture', 'Hardware requirements', 'Benchmarks', 'Release date'] as const;
