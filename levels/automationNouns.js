const where = document.querySelector("#wordbox > .space")
    , counterObj = document.getElementById("counter")
    , output = document.getElementById("output");
const answer = document.querySelector('meta[name="answer"]')
    , correctOrder = ["pronoun", "beverb", "article", "adjective", "noun"]
    , constant = document.querySelector('meta[name="constant"]')
    , actualConstant = JSON.parse(constant.content)
    , nouns = document.querySelector('meta[name="nouns"]')
    , actualNouns = JSON.parse(nouns.content);

document.addEventListener('deal', deal);
let countMax = 0
for(let i = 0; i < actualNouns.length; i++) {
    countMax += actualNouns[i][1].length
}
let countCur = 0;
deal();
function deal() {
    const currentStack = []
    const nonrandomStack = [];
    nonrandomStack.push(...actualConstant);
    pushNoun(nonrandomStack)
    randomise(nonrandomStack, currentStack);
    currentStack.forEach((pair) => {
        const card = document.createElement("span");
        card.classList.add(pair[0]);
        card.innerText = pair[1];
        where.appendChild(card);
    });
// -----------------------SETTING CORRECT ANSWER ----------------------

    const cards = document.querySelectorAll("#wordbox > .space > span")
    const words = new Map()
    cards.forEach((card) => {
        words.set(card.className, card.textContent);
    });

    const sentence = []
    correctOrder.forEach((current) => {
        if(words.has(current)) {
            sentence.push(words.get(current));
        };
    });
    answer.content = sentence.join(" ");
    countCur++;
    counterObj.innerText = `${countCur}/${countMax}`;
    document.dispatchEvent(new CustomEvent('relogic'));
    if(countCur === countMax) {
        document.dispatchEvent(new CustomEvent('allowWin'));
    };
};

function pushNoun(stack) {
    const chosenCategory = random(actualNouns.length)
    const category = actualNouns[chosenCategory]
    let chosenNoun = choosing(category[1])
    if(chosenNoun) {
        stack.push(category[0]);
        stack.push(["noun", chosenNoun]);
        output.innerText = chosenNoun
    } else {
        actualNouns.splice(chosenCategory, 1);
        pushNoun(stack);
    };
}

function choosing(anArray) {
    const aNumber = random(anArray.length)
        , [chosen] = anArray.splice(aNumber, 1);
    return chosen;
};

function random(max) {
    return Math.floor(Math.random() * max);
};

function randomise(fromArray, toArray) {
    while (fromArray.length > 0) {
        const aNumber = random(fromArray.length)
            , [chosen] = fromArray.splice(aNumber, 1);
        toArray.push(chosen);
    };
};