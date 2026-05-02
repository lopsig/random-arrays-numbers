const randomNumber = () => {
  let random = Math.random()
  let number = Math.ceil(random * 100)
  return number
};

function generateRandomNumber() {
  let randomArray = []
  let input = (document.getElementById("inputNumber")).value
  if (input >20 || input < 5) {
    let divRandom = document.getElementById("divRandom");
    divRandom.innerHTML = "Ingresa solo números entre el 5 y 20"
  } else {
    for (let i = 0; i < input; i++) {
      
      let rNumber = randomNumber()
      randomArray.push(rNumber)
    }
    showResult(randomArray)
    
    console.log(randomArray)
  }

  
}

const showResult = (arrayNumbers) => {
  let contentTable =
    "<table>" +
      "<tr><th>"+ "NUMEROS" +"</th></tr>"
  let divRandom = document.getElementById("divRandom");
  for (let index = 0; index < arrayNumbers.length; index++) {
      contentTable +=
      "<tr><td>"+ arrayNumbers[index] +"</td></tr>"
      //"</table >"; 
    
  }
  
  contentTable += "</table >";

  divRandom.innerHTML = contentTable


}