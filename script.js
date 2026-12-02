const firstText = prompt('შეიყვანე პირველი რიცხვი:');
const secondText = prompt('შეიყვანე მეორე რიცხვი:');
console.log('ტექსტები:', firstText, secondText);
console.log('ტიპები (ტექსტი):', typeof firstText,firstText, typeof secondText, secondText);

const first = Number(firstText);
const second = Number(secondText);
console.log('ტიპები (რიცხვი):', typeof first,first, typeof second,second);
const sum = first + second;
const difference = first - second;
const product = first * second;
const quotient = first / second;

console.log(first + ' + ' + second + ' = ' + sum);
console.log(first + ' - ' + second + ' = ' + difference);
console.log(first + ' * ' + second + ' = ' + product);
console.log(first + ' / ' + second + ' = ' + quotient);
alert('ჯამი: ' + sum + ', ნამრავლი: ' + product);