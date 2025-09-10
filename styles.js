const myForm = document.getElementById('myForm');
const myField = document.getElementById('myField');
myForm.addEventListener('submit', function(event){

    
  
    event.preventDefault();
    const fielValue = firstField.value;
   const numberValue=secondField.value;
   const answerValue=answerField.value;
   const convertFirst=Number(fielValue);
   const convertSecond=Number(numberValue);
   const convertAnswer=Number(answerValue);
   const result=convertFirst + convertSecond;
   if (convertAnswer == result){
    console.log(`Good Job!!!, You won the answer is ${result}`);
   }
   else{
    console.log(`Ah!!!, you failed, the correct answer is ${result}`);
   }
    
    
    });