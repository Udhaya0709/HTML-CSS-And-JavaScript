function sortWords(sentence) {
  return sentence.split(" ").sort().join(" ");
}

// Example
console.log(sortWords("banana apple mango"));