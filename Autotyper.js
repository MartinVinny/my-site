export default class Autotyper extends EventTarget {
  #currentWord = null;
  #indexNextWord = null;
  #indexNextChar = null;
  #action = null;
  #indexDelayPerWord = 0;
  #event = null;
  constructor(wordsList, actionSpeed, delayPerWord, typerCursor, uiPortal) {
    super();
    this.wordsList = wordsList;
    this.actionSpeed = actionSpeed;
    this.delayPerWord = delayPerWord;
    this.typerCursor = typerCursor;
    this.uiPortal = uiPortal;
  }

  run() {
    setInterval(() => {
      if (this.#wordListDone()) {
        console.log("repeating");
        this.#repeatWordsList();
      }
      if (this.#action == null) {
        console.log("setting new Word");
        this.#setCurrentWord();
      }

      this.#nextAction();
    }, this.actionSpeed);
  }

  #wordListDone() {
    const doneWordsList =
      this.#indexNextWord >= this.wordsList.length &&
      this.uiPortal.length == 0 &&
      this.#action == null;
    return doneWordsList;
  }
  #nextAction() {
    if (this.#canContinueCurrentWordWriting()) {
      this.#writeChar();
    } else {
      if (this.#indexDelayPerWord >= this.delayPerWord) {
        this.#deleteChar();
      } else {
        this.#indexDelayPerWord++;
        // console.log(this.#indexDelayPerWord);
      }
    }
  }
  #canContinueCurrentWordWriting() {
    this.#currentWord.length;
    return (
      this.uiPortal.length - 1 < this.#currentWord.length &&
      (this.#action == null || this.#action == "write")
    );
  }

  #repeatWordsList() {
    this.#currentWord = [];
    this.#action = null;
    this.#indexNextWord = null;
  }

  #setCurrentWord() {
    if (this.#indexNextWord == null) {
      this.#indexNextWord = 0;
    }
    this.#event = new CustomEvent("current-word-set", {
      detail: this.#indexNextWord,
    });
    this.dispatchEvent(this.#event);
    this.#currentWord = this.wordsList[this.#indexNextWord];
    this.#indexNextWord++;
    this.#indexNextChar = 0;
    this.#indexDelayPerWord = 0;
  }
  #writeChar() {
    if (this.#action == null) {
      this.#action = "write";
    }
    if (this.uiPortal.length > 1) {
      this.uiPortal.pop(); // remove typer cursor before new write action
    }
    this.uiPortal.push(
      ...[this.#currentWord.charAt(this.#indexNextChar), this.typerCursor]
    );
    this.#indexNextChar++;
  }

  #deleteChar() {
    if (this.#action == "write") {
      this.#action = "delete";
    }
    this.uiPortal.pop(); // remove cursor
    this.uiPortal.pop(); // remove char
    if (this.uiPortal.length == 0) {
      this.#action = null;
    } else {
      this.uiPortal.push(this.typerCursor); // reput cursor
    }
  }
}
