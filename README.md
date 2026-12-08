# Ennoia

Ennoia is an independent AI research project focused on improving model capability relative to computational cost. We plan to release models with open weights first and work toward fully open-source releases.

The project investigates whether more efficient architectures, training methods, and inference mechanisms can make capable AI accessible on smaller computing systems.

## Models

The initial objective is to develop the most capable and computationally efficient model achievable with the research and resources available. Model size will be determined by research findings, architectural requirements, and available computation, not by predetermined capability tiers.

Ennoia plans to train its own foundation models from scratch. Any experimental derivatives of third-party models will be identified separately, with their base model and applicable license terms documented.

### Release philosophy

Initial releases will provide downloadable weights and deployment documentation for self-hosting under each model's release terms. Fully open-source models also require the materials and permissions needed to study, modify, reproduce, and share them.

We aim to publish training code, methodologies, data documentation, and reproducible training pipelines progressively as our research and infrastructure mature and funding becomes sustainable.

We plan to charge for hosted access and managed infrastructure. The same model capabilities will be available through self-hosting.

### Naming

Models are named by parameter count:

```
Ennoia-[Parameter Count]
```

For example, `Ennoia-7B`. This example illustrates the format only; it is not a planned model, a confirmed specification, or a development target.

- Variants of a model may take a descriptive suffix where applicable, such as `Ennoia-7B-Base` and `Ennoia-7B-Instruct`.
- Generation numbers are introduced only once a meaningful subsequent generation exists, for example `Ennoia2-7B`, `Ennoia2.5-7B`, `Ennoia3-7B`. A whole generation number represents a substantial improvement in architecture, training methodology, efficiency, or capability; a decimal version represents an intermediate improvement.
- An increase in parameter count alone does not constitute a new generation.

Parameter count is a technical specification, not a measure of intelligence or a guaranteed indicator of capability. Additional sizes, specialized variants, and named capability tiers may be introduced when research findings and practical requirements justify them.

All models share the Ennoia identity: the Noetic Spiral, the lowercase `ennoia` wordmark, and deep violet `#65508B`. Models are distinguished by their names and published technical specifications, not by individual logos.

Earlier drafts of this README proposed four named tiers (Ennoia Doxa, Logos, Gnosis, and Sophia). That naming has been superseded by the convention above.

## Development

This repository is intended to house Ennoia's model implementation as the code becomes ready to publish, including:

- Model architectures and shared components
- Tokenization and data processing
- Training and post-training
- Inference and computational optimization
- Evaluation, benchmarking, and testing

Architectural decisions will be guided by research and reproducible experiments rather than predetermined scaling targets.

## Research

Foundational research is maintained separately in [AI-Research](https://github.com/Aslkois/AI-Research).

Ennoia will serve as the implementation of validated research findings, with particular emphasis on model quality relative to training compute, inference compute, and memory requirements.

## Status

Ennoia is in the foundational research phase. No trained models, weights, or benchmark results have been released.

## License

The repository's original software is licensed under the [GNU Affero General Public License v3.0](LICENSE). Model weights, datasets, and third-party components may be subject to separate licensing terms.

## Website

The project website lives in [`website/`](website/) and is published at
[aslkois.github.io/Ennoia](https://aslkois.github.io/Ennoia/). The design specification, brand rules,
and build and deployment instructions are in [`website/DESIGN.md`](website/DESIGN.md).
