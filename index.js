function convertToCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}

function describeTemperature(fahrenheit) {
  const celsius = convertToCelsius(fahrenheit);
  let description;
  if (celsius < 0) {
    description = "Very Cold";
  } else if (celsius < 20) {
    description = "Cold";
  } else if (celsius < 30) {
    description = "Warm";
  } else if (celsius < 40) {
    description = "Hot";
  } else {
    description = "Very Hot";
  }

  return `The temperature is ${celsius.toFixed(
    2
  )}°C, which is considered "${description}".`;
}

let fahrenheit = prompt("Enter temperature in Fahrenheit:");
alert(describeTemperature(fahrenheit));
