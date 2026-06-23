//3 multiple choice questions

//each question has at least 2 answer options

//validate input

let score = 0;

let question;
let answer;

const username = prompt("What's your name?");
alert(`Hello, ${username}! Prepare for a ridiculous quiz.`);

question =
  prompt(`What is the Answer to the Ultimate Question of Life, the Universe, and Everything?
[1] To be happy
[2] To understand why people don't like pineapple on pizza. Seriously, the perfect mix of sweet and savory.
[3] 42
`);

answer = Number(question);

if (Number.isNaN(answer) || answer < 1 || answer > 3) {
  alert("Your answer must be 1, 2, or 3.");
} else if (answer === 3) {
  alert("Nerd humor! Woo!");
  score = score + 1;
} else {
  alert(
    "Nope. Although it may seem like it, that was not a subjective question.",
  );
}

question = prompt(`What is the air-speed velocity of an unladen swallow?
[1] 11 meters/second
[2] An African or European swallow?
[3] 42
`);

answer = Number(question);

if (Number.isNaN(answer) || answer < 1 || answer > 3) {
  alert("Your answer must be 1, 2, or 3.");
} else if (answer === 2) {
  alert("You got the reference! Woo!");
  score = score + 1;
} else if (answer === 1) {
  alert("Technically correct, but we're not looking for literal answers.");
} else if (answer === 3) {
  alert(
    "That was the answer to the first question. Why would the answer be the same 2 times in a row???",
  );
}

question =
  prompt(`How many Lowe's would Rob Lowe rob if Rob Lowe could rob Lowe's?
[1] Question is invalid: Rob Lowe would not rob Lowe's.
[2] 15, probably
[3] Idk. Seems like more of a Home Depot guy
`);

answer = Number(question);

if (Number.isNaN(answer) || answer < 1 || answer > 3) {
  alert("Your answer must be 1, 2, or 3.");
} else if (answer === 1) {
  alert(
    "That's right! Rob Lowe is on record (probably) saying that he would not rob Lowe's.",
  );
  score = score + 1;
} else {
  alert("Nope. C'mon, that one was obvious.");
}

// After the quiz, show the user a different message depending on their performance. There should be distinct messages for at least these scenarios:
// The user answered 0 questions correctly.
// The user answered all questions correctly.
// The user answered some questions correctly.

if (score === 0) {
  alert(
    `${username}, bruh... are you in the right class? Your final score is ${score} out of 3.`,
  );
} else if (score === 3) {
  alert(`All done ${username}! ${score} out of 3! Perfect Score!`);
} else {
  alert(`${username}, you got ${score} out of 3. Eh,,, better than zero.`);
}
