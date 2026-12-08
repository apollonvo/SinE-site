let cards = document.querySelectorAll("#wordbox > .space > span")
const spaces = document.querySelectorAll(".space")
    , above = document.getElementById("above")
    , words = document.querySelectorAll("#sentence > span")
    , output = document.getElementById("output");
const answer = document.querySelector('meta[name="answer"]')
    , next = document.querySelector('link[rel="next"]');
let posx1
  , posy1
  , posx2
  , posy2;
logic()

document.addEventListener('relogic', logic)

function shift() {
    spaces.forEach((space) => {
        if(space.children.length > 1) {
            const allCards = Array.from(space.children)
            for (let which = 0; which < allCards.length; which++) {
                const shift = (which * 0.4) + "vw";
                allCards[which].style.transform = `translate(${shift}, -${shift})`;
            };
        };
    });
};

function logic() {
    cards = document.querySelectorAll("#wordbox > .space > span");
    cards.forEach((card) => {
        card.addEventListener('pointerdown', PointerDown);
        card.addEventListener('pointermove', PointerMove);
        card.addEventListener('pointerup', PointerUp);
        card.addEventListener('pointercancel', PointerUp)
    })
    shift()
}

function PointerDown(info) {
    const card = info.currentTarget;

    posx1 = info.clientX
    posy1 = info.clientY
    let cardwidth = (card.getBoundingClientRect().width / 4)
      , cardheight = (card.getBoundingClientRect().height / 4)
    above.appendChild(card)
    void card.offsetWidth
    card.classList.add("lifted");
    above.style.transform = `translate(${(posx1 - cardwidth)}px, ${posy1 - cardheight}px)`
    let mouse = info.pointerId;
    card.setPointerCapture(mouse);
}

let targeted = null;
function PointerMove(info) {
    const card = info.currentTarget;

    if (card.classList.contains("lifted")) {
        posx2 = info.clientX;
        posy2 = info.clientY;

        card.style.transform = `translate(${(posx2 / 1.1) - posx1}px, ${(posy2 / 1.1) - posy1}px)`;

        const elements = document.elementsFromPoint(posx2, posy2);
        let tag = true;
        elements.forEach((element) => {
            if(element.classList.contains("space")) {
                // document.getElementById("output").innerHTML = element;
                element.classList.add("target");
                if(!targeted) {
                    targeted = element;
                } else if(targeted != element) {
                    targeted.classList.remove("target")
                    targeted = element
                }
                tag = false;
            }
        })
        if(tag && targeted) {
            // document.getElementById("output").innerHTML = "";
            targeted.classList.remove("target");
            targeted = null;
        }
    }
}

function PointerUp(info) {
    const card = info.currentTarget;
    const free = document.querySelector("#wordbox .space:not(:has(*))");

    if(targeted) {
        targeted.classList.remove("target");
        stack(targeted, card);
        const sentence = [];
        words.forEach((word) => {
            sentence.push(word.textContent);
        });
        let complete_sentence = sentence.join(" ");
        if(complete_sentence === answer.content) {
            win();
        }
    } else if(free) {
        stack(free, card);
    } else {
        const slot = document.querySelector("#wordbox > .space");
        stack(slot, card);
    }
    card.classList.remove("lifted");
}

let winCond = true
let winSwitch = false
let lastRound = false
function allowWin() {
    lastRound = true
};
const counterObj = document.getElementById("counter")
function win() {
    if(counterObj){
        if(!winSwitch) {
            winCond = false
            winSwitch = true
            document.addEventListener('allowWin', allowWin)
        };
        if(!winCond) {
            words.forEach((word) => {word.firstChild.remove()});
            document.dispatchEvent(new CustomEvent('deal'));
        };
    };
    if(winCond) {
        const dialog = document.createElement('dialog');
        dialog.innerHTML = `
        <h1>Good job!</h1>
        <button id="nextbut">
            <img src="../Nextbut.svg" alt="Continue">
        </button>
        `;
        document.body.appendChild(dialog);
        dialog.showModal();

        const nextbut = document.getElementById("nextbut")
        nextbut.addEventListener('click', nextLevel);
        dialog.addEventListener('cancel', nextLevel);
        function nextLevel() {
            window.location.href = next.href
        };
    };
    if(lastRound) {
        winCond = true
    };
};

function stack(slot, card) {
    slot.appendChild(card);
    const stackHeight = slot.children.length - 1
        , shift = (stackHeight * 0.4) + "vw";
    card.style.transform = `translate(${shift}, -${shift})`;
}