import { useState, useMemo } from "react";
import DropoutView from "./DropoutView.jsx";

function generateInputValues(n) {
  // random activations between 0 and 1
  return Array.from({ length: n }, () =>
    Number((Math.random()).toFixed(2))
  );
}

function generateMask(n, dropoutRate) {
  const keepProb = 1 - dropoutRate;
  return Array.from({ length: n }, () =>
    Math.random() < keepProb ? 1 : 0
  );
}

function applyDropout(inputs, mask, dropoutRate) {
  const keepProb = 1 - dropoutRate;
  return inputs.map((v, i) =>
    mask[i] === 1 ? Number((v / keepProb).toFixed(2)) : 0
  );
}

export default function App() {
  const [numNeurons, setNumNeurons] = useState(10);
  const [dropoutRate, setDropoutRate] = useState(0.4);

  const [inputs, setInputs] = useState(() => generateInputValues(10));
  const [mask, setMask] = useState(() => generateMask(10, 0.4));
  const [outputs, setOutputs] = useState(() =>
    applyDropout(inputs, mask, 0.4)
  );

  const activeCount = useMemo(
    () => mask.filter((m) => m === 1).length,
    [mask]
  );
  const droppedCount = useMemo(
    () => mask.filter((m) => m === 0).length,
    [mask]
  );

  const handleGenerate = () => {
    const newInputs = generateInputValues(numNeurons);
    const newMask = generateMask(numNeurons, dropoutRate);
    const newOutputs = applyDropout(newInputs, newMask, dropoutRate);

    setInputs(newInputs);
    setMask(newMask);
    setOutputs(newOutputs);
  };

  return (
    <div className="page">
      <header className="header">
        <h1>Dropout Visualizer</h1>
        <p className="subtitle">
          Interactive tool to show how neurons are randomly dropped
          during training using dropout regularization.
        </p>
      </header>

      {/* Control Panel */}
      <section className="card controls-card">
        <h2>Parameter Control Interface</h2>
        <div className="controls-grid">
          <div className="control">
            <label>
              Number of Neurons: <span>{numNeurons}</span>
            </label>
            <input
              type="range"
              min="4"
              max="32"
              value={numNeurons}
              onChange={(e) => {
                const n = Number(e.target.value);
                setNumNeurons(n);
                // resize arrays when slider moves
                const newInputs = generateInputValues(n);
                const newMask = generateMask(n, dropoutRate);
                const newOutputs = applyDropout(
                  newInputs,
                  newMask,
                  dropoutRate
                );
                setInputs(newInputs);
                setMask(newMask);
                setOutputs(newOutputs);
              }}
            />
          </div>

          <div className="control">
            <label>
              Dropout Rate: <span>{dropoutRate.toFixed(2)}</span>
            </label>
            <input
              type="range"
              min="0"
              max="0.8"
              step="0.05"
              value={dropoutRate}
              onChange={(e) => {
                const d = Number(e.target.value);
                setDropoutRate(d);
                const newMask = generateMask(numNeurons, d);
                const newOutputs = applyDropout(inputs, newMask, d);
                setMask(newMask);
                setOutputs(newOutputs);
              }}
            />
          </div>

          <button className="btn" onClick={handleGenerate}>
            Generate Dropout
          </button>
        </div>

        <p className="hint">
          Tip: Move the sliders and click <b>Generate Dropout</b> to see
          different random masks just like different training steps.
        </p>
      </section>

      {/* Visualization & Analysis */}
      <section className="layout-two">
        <div className="card">
          <h2>Neuron-Level Visualization</h2>
          <DropoutView
            inputs={inputs}
            outputs={outputs}
            mask={mask}
            dropoutRate={dropoutRate}
          />
        </div>

        <div className="card analysis-card">
          <h2>Experiment Analysis & Results</h2>
          <ul className="stats-list">
            <li>
              <span>Total Neurons</span>
              <span>{numNeurons}</span>
            </li>
            <li>
              <span>Dropout Rate (D)</span>
              <span>{dropoutRate.toFixed(2)}</span>
            </li>
            <li>
              <span>Keep Probability (1 - D)</span>
              <span>{(1 - dropoutRate).toFixed(2)}</span>
            </li>
            <li>
              <span>Active Neurons</span>
              <span>{activeCount}</span>
            </li>
            <li>
              <span>Dropped Neurons</span>
              <span>{droppedCount}</span>
            </li>
          </ul>

          <p className="analysis-text">
            Each experiment randomly generates a new Bernoulli mask, which
            decides which neurons are kept (active) and which are dropped.
            Remaining neurons are scaled using inverted dropout so that the
            expected activation stays constant between training and
            inference.
          </p>
        </div>
      </section>
    </div>
  );
}
