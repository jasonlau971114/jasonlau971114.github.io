const input = document.querySelector('#voltage');
const inputValue = document.querySelector('#input-value');
const adc = document.querySelector('#adc');
const state = document.querySelector('#state');
const frame = document.querySelector('#frame');

function updateTelemetry() {
  const voltage = Number(input.value);
  const count = Math.round(voltage * 4095 / 3.3);
  const status = voltage < 0.4 ? 'LOW' : voltage > 2.9 ? 'HIGH' : 'OK';
  inputValue.value = `${voltage.toFixed(2)} V`;
  adc.textContent = count;
  state.textContent = status;
  frame.textContent = `ADC=${count},STATUS=${status}`;
}

input.addEventListener('input', updateTelemetry);
for (const button of document.querySelectorAll('[data-voltage]')) {
  button.addEventListener('click', () => {
    input.value = button.dataset.voltage;
    updateTelemetry();
  });
}
updateTelemetry();
