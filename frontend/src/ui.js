const $ = (id) => document.getElementById(id);

export function showHint(text) {
    const el = $("hint");
    el.textContent = text;
    el.hidden = false;
}

export function hideHint() {
    $("hint").hidden = true;
}

export function showExhibit(exhibit) {
    $("sheetTitle").textContent = exhibit.name;
    $("sheetDesc").textContent = exhibit.description;

    const list = $("sheetDetails");
    list.replaceChildren();
    for (const d of exhibit.details ?? []) {
        const li = document.createElement("li");
        li.textContent = d;
        list.append(li);
    }
    list.hidden = true;

    const more = $("moreBtn");
    more.hidden = !(exhibit.details && exhibit.details.length);
    more.textContent = "Mai mult";
    $("sheet").hidden = false;
}

export function hideExhibit() {
    $("sheet").hidden = true;
}

export function initSheet({onClose} = {}) {
    $("closeBtn").addEventListener("click", () => {
        hideExhibit();
        onClose?.();
    });
    $("moreBtn").addEventListener("click", () => {
        const list = $("sheetDetails");
        list.hidden = !list.hidden;
        $("moreBtn").textContent = list.hidden ? "Mai mult" : "Mai putin";
    });
}

