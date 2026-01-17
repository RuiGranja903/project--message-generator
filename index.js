const beginnings = [
  "Today you will",
  "This week you might",
  "Be careful, you may"
];

const middles = [
  "meet someone strange",
  "make a terrible decision",
  "feel unusually confident"
];

const endings = [
  "and regret it immediately.",
  "but it will be funny later.",
  "and no one will believe you."
];

function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

const message = `${getRandomItem(beginnings)} ${getRandomItem(middles)} ${getRandomItem(endings)}`;

console.log(message);
