# EvalOps

Compare two answer versions against reference phrases and required source IDs.

[Open interactive demo](https://bhargavigudisa.github.io/evalops/) · [Portfolio](https://bhargavigudisa.github.io/)

![EvalOps sample run](preview.png)

## Retrieval benchmark

```sh
node benchmark.mjs > evaluation.json
node report.mjs evaluation.json
```

Import evaluation.json into the demo or run the built-in benchmark. The baseline looks for the first long query word. The candidate ranks sources by inverse document frequency and returns the highest-ranked passage. The six synthetic cases are a smoke test. Recall measures whether the expected ID appears among the first K hits. The process exits with code 1 for top-three recall below 90% or any answer regression.

For optional local inference with an installed [Ollama](https://docs.ollama.com/api/generate) model, set OLLAMA_MODEL to its exact local name. The CLI sends only the question and top three passages to localhost. The hosted demo runs extractive scoring without a model.

```sh
OLLAMA_MODEL=your-local-model node benchmark.mjs suite.json > evaluation.json
```

Custom suite format

```json
{"documents":[["A1","Shipping takes two days."]],"cases":[["How long does shipping take?","two days","A1"]]}
```

## Try it

Open **Edit records**, change a sample or add a row, then choose **Run analysis**. Use **Export report** to download the inputs, history and results. Reset restores the fictional sample and clears local history.

Use bracketed IDs such as [R1]. These deterministic checks measure phrase and citation presence. They cannot establish factual accuracy or detect negation.

## Run locally

Use Python 3 for static hosting and Node 24+ for offline reports and tests. No packages or credentials required.

```sh
python -m http.server 8000 --directory public
```

Open http://localhost:8000. In a second terminal run

```sh
node --test
node report.mjs
node report.mjs --history
```

Pass a downloaded JSON file to `node report.mjs path/to/report.json` to recompute from its inputs. Each input row contains strings in this order — Question,Required phrase,Source ID,Version A,Version B. The last column of CLI output is the numeric chart or count value.

## Design and limits

```text
Browser editor → engine.mjs → results → localStorage / JSON
JSON or sample → engine.mjs → CLI     → SQLite run history
```

The browser and CLI use the same rules. SQLite stores both inputs and results so runs can be compared offline. Dates are evaluated at run time. Browser edits stay on the device. Use non-sensitive examples only. This is a single-user project with no hosted database, external service connections or access control. The activity log is editable local data.
