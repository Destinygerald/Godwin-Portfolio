export function splitText(el, className = "") {
  const element = document.querySelector(el);

  const text = element.textContent;

  element.innerHTML = "";

  text.split("").forEach((char) => {
    const span = document.createElement("span");
    span.classList.add(className);
    span.textContent = char === " " ? "\u00A0" : char;
    element.appendChild(span);
  });
}

export function splitTextToWords(el, wordClass, letterClass) {
  const element = document.querySelector(el);

  const text = element.textContent;

  element.innerHTML = "";

  text.split(" ").forEach((word, i) => {
    const wordSpan = document.createElement("span");
    wordSpan.classList.add(wordClass);

    word.split("").forEach((char) => {
      const charSpan = document.createElement("span");
      charSpan.classList.add(letterClass);

      charSpan.textContent = char;
      wordSpan.append(charSpan);
    });

    const space =
      i != 0 ? document.createTextNode(" ") : document.createTextNode("");

    element.appendChild(space);
    element.appendChild(wordSpan);
  });
}
