const textInput = document.getElementById('textInput');
const capsLock = document.getElementById('capsLock');
const shift = document.getElementById('shift');
const backspace = document.getElementById('backspace');
const space = document.getElementById('space');
const keys = document.querySelectorAll('.key[data-char]');

let isCaps = false;
let isShift = false;

capsLock.addEventListener('click', () => {
    isCaps = !isCaps;
    capsLock.classList.toggle('active', isCaps);
});

shift.addEventListener('click', () => {
    isShift = !isShift;
    shift.classList.toggle('active', isShift);
});

keys.forEach(key => {
    key.addEventListener('click', () => {
        showClickEffect(key);
        typeCharacter(key.getAttribute('data-char'));
    });
});

space.addEventListener('click', () => {
    showClickEffect(space);
    typeCharacter(' ');
});

backspace.addEventListener('click', () => {
    showClickEffect(backspace);
    textInput.value = textInput.value.slice(0, -1);
});

function showClickEffect(keyElement) {
    keyElement.classList.add('clicked');
    setTimeout(() => {
        keyElement.classList.remove('clicked');
    }, 150);
}

function typeCharacter(char) {
    if (char.length === 1 && /[a-zA-Z]/.test(char)) {
        if (isCaps ^ isShift) {
            char = char.toUpperCase();
        } else {
            char = char.toLowerCase();
        }
    }
    textInput.value += char;

    if (isShift) {
        isShift = false;
        shift.classList.remove('active');
    }
}

window.addEventListener('keydown', (e) => {
    const key = e.key.toUpperCase();

    let matchedButton = null;
    if (key.length === 1 && /[A-Z]/.test(key)) {
        matchedButton = Array.from(keys).find(k => k.getAttribute('data-char') === key);
    } else if (key === ' ') {
        matchedButton = space;
    } else if (key === 'BACKSPACE') {
        matchedButton = backspace;
    } else if (key === 'SHIFT') {
        shift.classList.add('active');
        isShift = true;
        return;
    } else if (key === 'CAPSLOCK') {
        isCaps = !isCaps;
        capsLock.classList.toggle('active', isCaps);
        return;
    }

    if (matchedButton) {
        showClickEffect(matchedButton);
        if (key === 'BACKSPACE') {
            textInput.value = textInput.value.slice(0, -1);
        } else if (key === ' ') {
            typeCharacter(' ');
        } else {
            typeCharacter(key);
        }
        e.preventDefault();
    }
});

window.addEventListener('keyup', (e) => {
    if (e.key === 'Shift') {
        isShift = false;
        shift.classList.remove('active');
    }
});