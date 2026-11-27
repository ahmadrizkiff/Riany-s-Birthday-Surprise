// MEMORY MATCH — pasangan dibuat dari foto kalian sendiri, tanpa ikon/foto random.
const photoPairs = [
  { id: 'memory-01', src: 'assets/photos/memory-01.jpg', alt: 'Foto mirror selfie kalian berdua' },
  { id: 'memory-03', src: 'assets/photos/memory-03.jpg', alt: 'Selfie kalian berdua' },
  { id: 'memory-04', src: 'assets/photos/memory-04.jpg', alt: 'Momen cium pipi' },
  { id: 'memory-05', src: 'assets/photos/memory-05.jpg', alt: 'Foto kalian berdampingan' },
  { id: 'memory-07', src: 'assets/photos/memory-07.jpg', alt: 'Foto photobooth kalian' }
];
const board = document.getElementById('memoryBoard');
const pairsFound = document.getElementById('pairsFound');
const movesDisplay = document.getElementById('moves');
const matchFeedback = document.getElementById('matchFeedback');
const winMessage = document.getElementById('winMessage');
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let found = 0;
let moveCount = 0;
let mismatchTimer = null;

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function setupMatch() {
  if (mismatchTimer) clearTimeout(mismatchTimer);
  firstCard = secondCard = null;
  lockBoard = false;
  found = 0;
  moveCount = 0;
  pairsFound.textContent = '0';
  movesDisplay.textContent = '0';
  matchFeedback.textContent = 'Good luck, sayanggg! ♡';
  winMessage.hidden = true;
  board.innerHTML = '';

  const deck = shuffle([...photoPairs, ...photoPairs]);
  deck.forEach((photo, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'match-card';
    card.dataset.photo = photo.id;
    card.setAttribute('aria-label', `Kartu ${index + 1}, tertutup`);
    card.setAttribute('aria-pressed', 'false');

    const back = document.createElement('span');
    back.className = 'card-back';
    back.textContent = 'R + R';

    const image = document.createElement('img');
    image.src = photo.src;
    image.alt = photo.alt;
    image.draggable = false;
    image.loading = 'eager';

    card.append(back, image);
    card.addEventListener('click', () => flipCard(card, photo));
    board.appendChild(card);
  });
}

function flipCard(card, photo) {
  if (lockBoard || card.classList.contains('revealed') || card.classList.contains('matched')) return;
  card.classList.add('revealed');
  card.setAttribute('aria-pressed', 'true');
  card.setAttribute('aria-label', photo.alt);

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  moveCount++;
  movesDisplay.textContent = String(moveCount);

  if (firstCard.dataset.photo === secondCard.dataset.photo) {
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');
    firstCard.disabled = true;
    secondCard.disabled = true;
    firstCard = secondCard = null;
    found++;
    pairsFound.textContent = String(found);

    if (found === photoPairs.length) {
      matchFeedback.textContent = 'Kamu berhasil menemukan semua foto kita! ♡';
      winMessage.hidden = false;
      winMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      matchFeedback.textContent = 'Yeay, ketemu satu pasangan! Lanjut cari yang lain yaa ♡';
    }
  } else {
    lockBoard = true;
    matchFeedback.textContent = 'Belum cocok, coba ingat posisi fotonya yaa!';
    mismatchTimer = setTimeout(() => {
      [firstCard, secondCard].forEach((item) => {
        item.classList.remove('revealed');
        item.setAttribute('aria-pressed', 'false');
        item.setAttribute('aria-label', 'Kartu tertutup');
      });
      firstCard = secondCard = null;
      lockBoard = false;
    }, 950);
  }
}

document.getElementById('restartMatch').addEventListener('click', setupMatch);
setupMatch();

// CHAPTER 04 — Flip the reason cards.
document.querySelectorAll('.reason-card').forEach(card => {
  card.addEventListener('click', () => {
    const flipped = card.classList.toggle('flipped');
    card.setAttribute('aria-expanded', String(flipped));
  });
});

// CHAPTER 05 — Open and close the birthday letter.
const envelope = document.getElementById('openLetter');
const letter = document.getElementById('birthdayLetter');
envelope.addEventListener('click', () => {
  const opening = !envelope.classList.contains('is-open');
  envelope.classList.toggle('is-open', opening);
  letter.classList.toggle('is-visible', opening);
  envelope.setAttribute('aria-expanded', String(opening));
  letter.setAttribute('aria-hidden', String(!opening));
  envelope.querySelector('.envelope-label').textContent = opening ? 'CLOSE LETTER' : 'PRESS TO OPEN';
  if (opening) setTimeout(() => letter.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
});
