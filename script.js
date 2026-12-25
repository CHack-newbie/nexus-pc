
const opcje = document.querySelectorAll(".opcje input");

function obliczCene() {
    let suma = 0;
    let licznik = 0;

    opcje.forEach(opcja => {
        if (opcja.checked) {
            suma += Number(opcja.value);
            licznik++;
        }
    });

    document.getElementById("suma").textContent = suma;
    document.getElementById("licznik").textContent = licznik;
}

opcje.forEach(opcja => {
    opcja.addEventListener("change", obliczCene);
});

function wyczysc() {
    opcje.forEach(opcja => {
        opcja.checked = false;
    });

    obliczCene();
    zapiszWybor();
}

obliczCene();
function zapiszWybor() {
    const wybor = [];

    opcje.forEach(opcja => {
        if (opcja.checked) {
            wybor.push(opcja.value);
        }
    });

    localStorage.setItem("nexus-uslugi", JSON.stringify(wybor));
}

opcje.forEach(opcja => {
    opcja.addEventListener("change", zapiszWybor);
});

const zapisane = JSON.parse(
    localStorage.getItem("nexus-uslugi") || "[]"
);

opcje.forEach(opcja => {
    opcja.checked = zapisane.includes(opcja.value);
});

obliczCene();
function zamow() {
    const wybrane = [];

    opcje.forEach(opcja => {
        if (opcja.checked) {
            wybrane.push(opcja.parentElement.textContent.trim());
        }
    });

    if (wybrane.length === 0) {
        alert("Najpierw wybierz usługę!");
        return;
    }

    const cena = document.getElementById("suma").textContent;

    document.getElementById("wiadomosc").value =
        "Wybrane usługi:\n" +
        wybrane.join("\n") +
        "\n\nŁączna cena: " + cena + " zł";

    document.getElementById("kontakt").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("formularz").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("status").textContent =
        "To zapytanie demonstracyjne. Wiadomość nie została wysłana.";
});
lucide.createIcons();
const elementyAnimacji = document.querySelectorAll(
    ".karta, .uslugi h2, .kalkulator h2, .opcje, .kontakt h2, #formularz"
);

const obserwator = new IntersectionObserver(wpisy => {
    wpisy.forEach(wpis => {
        if (wpis.isIntersecting) {
            wpis.target.classList.add("aktywna");
        } else {
            wpis.target.classList.remove("aktywna");
        }
    });
}, {
    threshold: 0.1
});

elementyAnimacji.forEach(element => {
    element.classList.add("animacja");
    obserwator.observe(element);
});
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", () => {
    const otwarte = menu.classList.toggle("otwarte");

    hamburger.setAttribute("aria-expanded", otwarte);
    hamburger.setAttribute(
        "aria-label",
        otwarte ? "Zamknij menu" : "Otwórz menu"
    );
});

menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("otwarte");
        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Otwórz menu");
    });
});