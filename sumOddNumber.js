function sumOddNumber(num){

  let currentNum = 1;
  let i = 0

  let sum = 0;
  while(i <= num){
    console.log(currentNum);
    sum += currentNum;
    currentNum +=2;
    i++;
    

  }
  console.log(`Sum: ${sum}`);
  
}

sumOddNumber(5);

