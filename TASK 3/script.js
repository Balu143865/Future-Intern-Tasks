function convertTemp() {
  const input = document.getElementById("tempInput").value;
  const unit = document.querySelector('input[name="unit"]:checked').value;
  const resultDiv = document.getElementById("result");

  if (input === '' || isNaN(input)) {
    resultDiv.textContent = "Please enter a valid number.";
    return;
  }

  const temp = parseFloat(input);
  let result = '';

  switch (unit) {
    case 'C':
      result += `${(temp * 9/5 + 32).toFixed(2)} °F | `;
      result += `${(temp + 273.15).toFixed(2)} K`;
      break;
    case 'F':
      result += `${((temp - 32) * 5/9).toFixed(2)} °C | `;
      result += `${(((temp - 32) * 5/9) + 273.15).toFixed(2)} K`;
      break;
    case 'K':
      result += `${(temp - 273.15).toFixed(2)} °C | `;
      result += `${((temp - 273.15) * 9/5 + 32).toFixed(2)} °F`;
      break;
  }

  resultDiv.textContent = `Converted: ${result}`;
}
