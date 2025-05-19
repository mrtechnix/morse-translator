const morseCodeMap = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', 
  G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', 
  M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', 
  S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', 
  Y: '-.--', Z: '--..',
  0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-', 
  5: '.....', 6: '-....', 7: '--...', 8: '---..', 9: '----.',
  ' ': '/'
};

const reverseMorseCodeMap = Object.fromEntries(
  Object.entries(morseCodeMap).map(([key, value]) => [value, key])
);

function translateToMorse(text) {
  return text.toUpperCase().split('').map(char => morseCodeMap[char] || '').join(' ');
}

function translateFromMorse(morseCode) {
  return morseCode.split(' ').map(code => reverseMorseCodeMap[code] || '').join('');
}

document.getElementById('form').addEventListener('submit', function (e) {
  e.preventDefault();
  const text = document.getElementById('text').value;
  const from = document.getElementById('from').value;
  const to = document.getElementById('to').value;
  let result = '';

  if (from === 'latin' && to === 'morse') {
    result = translateToMorse(text);
  } else if (from === 'morse' && to === 'latin') {
    result = translateFromMorse(text);
  } else {
    result = text;
  }

  document.getElementById('resultText').textContent = result;
  document.getElementById('resultCard').classList.remove('hidden');
});