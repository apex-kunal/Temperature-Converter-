const celsius = document.getElementById('celsius');
const fahrenheit = document.getElementById('fahrenheit');
const kelvin = document.getElementById('kelvin');

function calculate(event){
  const current_value = Number(event.target.value);

  //switch case is preferred in this case
  switch(event.target.id){

    case "celsius":
      kelvin.value = (current_value + 273.32).toFixed(2);
      fahrenheit.value = (current_value * 1.8 + 32).toFixed(2);
      break;
    case "fahrenheit":
      celsius.value = ((current_value - 32) / 1.8).toFixed(2);
      kelvin.value = ((current_value - 32) / 1.8 + 273.32).toFixed(2);
      break;
    case "kelvin":
      celsius.value = (current_value - 273.32).toFixed(2);
      fahrenheit.value = ((current_value - 273.32) * 1.8 + 32).toFixed(2);
      break;
    default:
      break;
  }
}

