// Problem 1
function groupByLength(words) {
  let result = {};
  for (let i = 0; i < words.length; i++) {
    let length = words[i].length;
    if (result[length] === undefined) {
      result[length] = [];
    }
    result[length].push(words[i]);
  }
  return result;
}

console.log(groupByLength(["cat", "dog", "bird", "fish", "ant"]));

function removeDuplicates(arr) {
  let unique = [];
  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {
      unique.push(arr[i]);
    }
  }
  return { unique: unique, removed: arr.length - unique.length };
}

console.log(removeDuplicates([1, 2, 2, 3, 1, 4]));

function twoSum(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        return [i, j];
      }
    }
  }
  return null;
}

console.log(twoSum([2, 7, 11, 15], 9));
console.log(twoSum([1, 2, 3], 10));

// Problem 2

function cleanWord(word) {
  let letters = "abcdefghijklmnopqrstuvwxyz";
  let cleaned = "";
  for (let i = 0; i < word.length; i++) {
    if (letters.includes(word[i])) {
      cleaned = cleaned + word[i];
    }
  }
  return cleaned;
}

function analyzeText(text) {
  let words = text.toLowerCase().split(" ");
  let counts = {};
  let totalWords = 0;
  let longestWord = "";

  for (let i = 0; i < words.length; i++) {
    let word = cleanWord(words[i]);

    if (word === "") {
      continue;
    }

    totalWords = totalWords + 1;

    if (counts[word] === undefined) {
      counts[word] = 1;
    } else {
      counts[word] = counts[word] + 1;
    }

    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }

  let keys = Object.keys(counts);
  let mostCommonWord = "";
  let mostCommonCount = 0;

  for (let i = 0; i < keys.length; i++) {
    if (counts[keys[i]] > mostCommonCount) {
      mostCommonCount = counts[keys[i]];
      mostCommonWord = keys[i];
    }
  }

  return {
    totalWords: totalWords,
    uniqueWords: keys.length,
    mostCommonWord: mostCommonWord,
    mostCommonCount: mostCommonCount,
    longestWord: longestWord,
    counts: counts,
  };
}

console.log(
  analyzeText("The quick brown fox jumps over the lazy dog. The dog sleeps!"),
);
console.log(analyzeText(""));
