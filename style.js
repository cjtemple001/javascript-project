//string manipulation function

// reverse the string
function reverseString(str) {
  return str.split('').reverse().join('');
}

console.log(reverseString("hello"));


// count characters
function countCharacters(str) {
  return str.length;
}


console.log(countCharacters("welcome")); 


//capitalize words
function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}


console.log(capitalizeWords("hello world from temple"));




