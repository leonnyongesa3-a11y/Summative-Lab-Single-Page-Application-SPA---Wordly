const form = document.getElementById('search-form');
const input = document.getElementById('search-input');
const wordEl = document.getElementById('word');
const phoneticEl = document.getElementById('phonetic');
const audioEl = document.getElementById('audio');
const meaningsEl = document.getElementById('meanings');
const errorEl = document.getElementById('error');
const wordDetailsEl = document.getElementById('word-details');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const word = input.value.trim();
    if (!word) return;

    // Reset previous results
    wordEl.textContent = '';
    phoneticEl.textContent = '';
    audioEl.src = '';
    audioEl.classList.add('hidden');
    meaningsEl.innerHTML = '';
    errorEl.classList.add('hidden');

    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        if (!response.ok) throw new Error('Word not found');

        const data = await response.json();
        displayWord(data[0]);
    } catch (err) {
        errorEl.textContent = err.message;
        errorEl.classList.remove('hidden');
        wordDetailsEl.classList.add('hidden');
    }
});

function displayWord(data) {
    wordEl.textContent = data.word;
    
    // Phonetic
    if (data.phonetics && data.phonetics.length > 0) {
        const phonetic = data.phonetics.find(p => p.text);
        if (phonetic) phoneticEl.textContent = phonetic.text;

        const audio = data.phonetics.find(p => p.audio);
        if (audio && audio.audio) {
            audioEl.src = audio.audio;
            audioEl.classList.remove('hidden');
        }
    }

    // Meanings
    if (data.meanings && data.meanings.length > 0) {
        data.meanings.forEach(meaning => {
            const meaningDiv = document.createElement('div');
            meaningDiv.classList.add('meaning');

            const pos = document.createElement('h3');
            pos.textContent = meaning.partOfSpeech;
            meaningDiv.appendChild(pos);

            meaning.definitions.forEach(def => {
                const defEl = document.createElement('p');
                defEl.textContent = `Definition: ${def.definition}`;
                meaningDiv.appendChild(defEl);

                if (def.example) {
                    const exampleEl = document.createElement('p');
                    exampleEl.textContent = `Example: ${def.example}`;
                    meaningDiv.appendChild(exampleEl);
                }

                if (def.synonyms && def.synonyms.length > 0) {
                    const synonymsEl = document.createElement('p');
                    synonymsEl.textContent = `Synonyms: ${def.synonyms.join(', ')}`;
                    meaningDiv.appendChild(synonymsEl);
                }
            });

            meaningsEl.appendChild(meaningDiv);
        });
    }

    wordDetailsEl.classList.remove('hidden');
}
