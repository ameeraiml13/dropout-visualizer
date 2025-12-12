/* eslint-disable react/prop-types */
export default function DropoutView({ inputs, outputs, mask, dropoutRate }) {
  return (
    <div className="dropout-view">
      <div className="row-label">Before Dropout</div>
      <NeuronRow values={inputs} mask={mask} mode="input" />

      <div className="row-label center">Dropout Mask</div>
      <MaskRow mask={mask} />

      <div className="row-label">
        After Dropout (rate = {dropoutRate.toFixed(2)})
      </div>
      <NeuronRow values={outputs} mask={mask} mode="output" />
    </div>
  );
}

function NeuronRow({ values, mask, mode }) {
  return (
    <div className="neuron-row">
      {values.map((v, idx) => {
        const active = mask[idx] === 1;
        return (
          <div
            key={idx}
            className={`neuron ${active ? "active" : "dropped"}`}
          >
            {v.toFixed(2)}
          </div>
        );
      })}
    </div>
  );
}

function MaskRow({ mask }) {
  return (
    <div className="neuron-row">
      {mask.map((m, idx) => (
        <div
          key={idx}
          className={`neuron mask ${m === 1 ? "active" : "dropped"}`}
        >
          {m}
        </div>
      ))}
    </div>
  );
}
