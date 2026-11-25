const params = new URLSearchParams(window.location.search);
const themeStylesheet = document.querySelector("#theme-stylesheet");

if (themeStylesheet) {
    themeStylesheet.href = params.get("theme") === "silly"
        ? "css/silly.css"
        : "css/solid.css";
}
