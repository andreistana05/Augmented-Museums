import "../css/index.css";
import { startCamera, takeSnapshot } from "./camera.js";
import { identify } from "./api.js";
import { initSheet, showExhibit, hideExhibit, showHint, hideHint } from "./ui.js";

const MAX_VIEWS = 4;
const ANGLES = [
    "din fata",
    "din partea stanga",
    "din partea dreapta",
    "usor din lateral si de sus",
];

const video = document.getElementById("video");
const startBtn = document.getElementById("startBtn");
const snapBtn = document.getElementById("snapBtn");

let shots = [];
let busy = false;

function resetFlow() {
    shots = [];
    snapBtn.textContent = "Identifica";
}

initSheet({onClose: () => showHint("Indreapta camera spre un exponat.") });

startBtn.addEventListener("click", async () => {
    try {
        await startCamera(video);
        startBtn.hidden = true;
        snapBtn.hidden = false;
        showHint("Centreaza exponatul in cadru si apasa Identifica");
    } catch (err) {
        showHint(`Eroare camera: ${err.name} - ${err.message}`);
    }
});

snapBtn.addEventListener("click", async () => {
    if (busy) return;
    busy = true;
    snapBtn.disabled = true;
    try {
        hideExhibit();
        shots.push(await takeSnapshot(video));
        showHint("Se analizeaza...");

        const r = await identify(shots);
        console.log(r);

        if (r.status === "identified") {
            hideHint();
            showExhibit(r.exhibit);
            resetFlow();
        } else if (shots.length < MAX_VIEWS) {
            showHint(`Nu am recunoscut inca. Incearca ${ANGLES[shots.length]} ` + `(poza ${shots.length + 1} din ${MAX_VIEWS}).`);
            snapBtn.textContent = "Mai fa o poza la exponat.";
        } else {
            showHint("Exponat nerecunoscut. Incearca din nou sau alege alt exponat.");
            resetFlow();
        }
    } catch (err) {
        showHint("Exponat nerecunoscut. Incearca din nou sau alege alt exponat.");
        resetFlow();
    } finally {
        busy = false;
        snapBtn.disabled = false;
    }
});