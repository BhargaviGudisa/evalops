# EvalOps

Compare two answer versions against reference phrases and required source IDs.

[Open interactive demo](https://bhargavigudisa.github.io/evalops/) · [Portfolio](https://bhargavigudisa.github.io/)

![EvalOps sample run](preview.png)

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
