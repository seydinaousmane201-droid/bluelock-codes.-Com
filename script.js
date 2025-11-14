
document.addEventListener("DOMContentLoaded", () => {
    const list = document.getElementById("codes");
    const addBtn = document.getElementById("addBtn");

    function loadCodes() {
        const saved = JSON.parse(localStorage.getItem("codes") || "[]");
        list.innerHTML = saved.map(c => "<p>• " + c + "</p>").join("");
    }

    addBtn.onclick = () => {
        const pwd = prompt("Mot de passe :");
        if (pwd !== "migel28kj") return alert("Mot de passe incorrect");

        const code = prompt("Nouveau code :");
        if (!code) return;

        const saved = JSON.parse(localStorage.getItem("codes") || "[]");
        saved.push(code);
        localStorage.setItem("codes", JSON.stringify(saved));

        loadCodes();
    };

    loadCodes();
});
