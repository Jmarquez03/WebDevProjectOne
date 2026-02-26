const MAX_CHARS = 160;
const tweetInput = document.getElementById('tweet-input');
const charCountLabel = document.getElementById('char-count');
const tweetBtn = document.getElementById('tweet-btn');

function updateCharacterCount() {
  const length = tweetInput.value.length;
  const remaining = MAX_CHARS - length;

  charCountLabel.textContent =
    remaining >= 0
      ? `${remaining} character${remaining !== 1 ? 's' : ''} remaining`
      : `Over limit by ${-remaining} character${-remaining !== 1 ? 's' : ''}. Max 160 characters.`;

  charCountLabel.classList.remove('warning', 'over-limit');
  if (remaining < 0) {
    charCountLabel.classList.add('over-limit');
  } else if (remaining <= 20) {
    charCountLabel.classList.add('warning');
  }

  validateTweetInput();
}

function validateTweetInput() {
  const length = tweetInput.value.length;
  const overLimit = length > MAX_CHARS;

  tweetBtn.disabled = overLimit;
}

tweetInput.addEventListener('input', updateCharacterCount);
tweetInput.addEventListener('paste', function () {
  setTimeout(updateCharacterCount, 0);
});

updateCharacterCount();
