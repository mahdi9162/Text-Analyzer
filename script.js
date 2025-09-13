const inputText = document.getElementById('input-text');

// Analyze Button
const analyzeBtn = document.getElementById('analyze-btn');
analyzeBtn.addEventListener('click', (e) => {
  const inputTextValue = inputText.value;
  // Display Word Count
  const totalWord = wordCounter(inputTextValue);
  const wordCount = document.getElementById('word-count');
  wordCount.textContent = totalWord;
  // Display Character Count
  const totalChr = chrCount(inputTextValue);
  const characCount = document.getElementById('chr-count');
  characCount.textContent = totalChr;
  // Display Sentence Count
  const totalSen = senCounter(inputTextValue);
  const senCount = document.getElementById('sen-count');
  senCount.textContent = totalSen;
  // Display Most Frequent Word
  if (inputTextValue) {
    const theMostUsesWord = mostFrequentWord(inputTextValue);
    const theFrequentWord = document.getElementById('most-frequent-word');
    theFrequentWord.textContent = theMostUsesWord;
  }
});

// Search Button
const searchBtn = document.getElementById('search-btn');
searchBtn.addEventListener('click', (e) => {
  const searchField = document.getElementById('search-field');
  const foundDiv = document.getElementById('found-div');
  const inputTextValue = inputText.value;
  const searchFieldValue = searchField.value;
  const findTheWord = findMostUsesWord(inputTextValue, searchFieldValue);
  foundDiv.innerHTML = '';
  const newDiv = document.createElement('div');
  newDiv.innerHTML = `
            <p class="p-1.5 bg-white rounded-lg text-sm">
            Found
            <span>(${findTheWord ? findTheWord : 0}</span>
            times)
            <span><i class="fa-solid fa-magnifying-glass"></i></span>
          </p>`;
  if (searchFieldValue) {
    foundDiv.appendChild(newDiv);
  }
});

// Clear Button
const clearBtn = document.getElementById('clear-btn');
clearBtn.addEventListener('click', () => {
  location.reload();
});


// Functions =>

// Word Counter
const wordCounter = (sen) => {
  const splitWord = sen.split(' ');
  const totalWord = splitWord.filter((word) => word).length;
  return totalWord;
};

// Character Counter
const chrCount = (word) => {
  const wordLength = word.replace(/ /g, '').split('').length;
  return wordLength;
};

// Sentence Counter
const senCounter = (sen) => {
  const senSplit = sen.trim().split(/[.?!]/);
  const senCounter = senSplit.filter((item) => item).length;
  return senCounter;
};

// Most Frequent Word
const frequentWords = (word) => {
  const wordLowerCase = word.toLowerCase();
  const arrWord = wordLowerCase.split(/[,.?! ]/);
  const onlyWords = arrWord.filter((item) => item);
  let similarWord = {};
  onlyWords.forEach((item) => {
    if (similarWord[item]) {
      similarWord[item] = similarWord[item] + 1;
    } else {
      similarWord[item] = 1;
    }
  });
  return similarWord;
};

const mostFrequentWord = (text) => {
  const similarWord = frequentWords(text);
  let highestCount = 0;
  let mostFrequentWord = '';
  for (const item in similarWord) {
    if (similarWord[item] > highestCount) {
      highestCount = similarWord[item];
      mostFrequentWord = item;
    }
  }
  return `${mostFrequentWord}: (${highestCount} times)`;
};

// Find Your Word
const findMostUsesWord = (text, word) => {
  const lowerWord = word.toLowerCase();
  const mostUses = frequentWords(text);
  const result = mostUses[lowerWord];
  return result;
};
