const from = document.querySelector(".noun")
    , to = document.querySelector("#sentence > .space")
    , fromTop = (from.getBoundingClientRect().top + (from.getBoundingClientRect().height / 2)) + "px"
    , fromLeft = (from.getBoundingClientRect().left + (from.getBoundingClientRect().width / 2)) + "px"
    , toTop = (to.getBoundingClientRect().top + (to.getBoundingClientRect().height / 2)) + "px"
    , toLeft = (to.getBoundingClientRect().left + (to.getBoundingClientRect().width / 2)) + "px"

const animation = [
    {top: fromTop, left: fromLeft, scale: 1, offset: 0},
    {top: fromTop, left: fromLeft, scale: 1, offset: 0.05},
    {top: fromTop, left: fromLeft, scale: 0.7, offset: 0.1},
    {top: fromTop, left: fromLeft, scale: 0.7, offset: 0.2},
    {top: toTop, left: toLeft, scale: 0.7, offset: 0.80},
    {top: toTop, left: toLeft, scale: 0.7, offset: 0.85},
    {top: toTop, left: toLeft, scale: 1, offset: 0.9},
    {top: toTop, left: toLeft, scale: 1, offset: 1},
];

const timing = {
    duration: 2000,
    iterations: Infinity,
    easing: "ease-in-out",
};

const cursor = document.getElementById("cursor");
window.addEventListener("load", () => {
    cursor.animate(animation, timing)
});