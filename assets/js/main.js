console.log("OVOV JE JS");

// Ispisi
function oznaciObavezna() {
    let idListaObaveznih = ["ime", "email", "telefon", "prostor-div", "usluga", "datum", "saglasnost"];
    for (let i = 0; i < idListaObaveznih.length; i++) {
        let polje = document.getElementById(idListaObaveznih[i]);
        let labela = polje.parentNode.querySelector("label");
        let zvezda = document.createElement("span");
        zvezda.textContent = " *";
        zvezda.className = "zvezda";
        zvezda.id = "z-" + idListaObaveznih[i];

        labela.appendChild(zvezda);
    }
}

function formaNapuniUsluge() {
    let listaUsluga = ["Lepljenje podnih pločica", "Lepljenje zidnih pločica", "Lepljenje mozaika"];
    let lista = document.getElementById("usluga");

    let prvi = document.createElement("option");
    prvi.value = 0;
    prvi.textContent = "Izaberite uslugu...";
    lista.appendChild(prvi);

    for (let i = 0; i < listaUsluga.length; i++) {
        let opcija = document.createElement("option");
        opcija.value = listaUsluga[i];
        opcija.textContent = listaUsluga[i];
        lista.appendChild(opcija);
    }
}

function formaNapuniRadio() {
    let listaProstora = ["Stan", "Kuća", "Poslovni prostor"];
    let kontejner = document.getElementById("prostor-div");

    for (let i = 0; i < listaProstora.length; i++) {
        let div = document.createElement("div");
        div.className = "form-check form-check-inline";

        let input = document.createElement("input");
        input.type = "radio";
        input.name = "prostor";
        input.id = "prostor" + i;
        input.value = listaProstora[i];
        input.className = "form-check-input";

        let label = document.createElement("label");
        label.htmlFor = "prostor" + i;
        label.className = "form-check-label";
        label.textContent = listaProstora[i];

        div.appendChild(input);
        div.appendChild(label);
        kontejner.appendChild(div);
    }
}

function formaNapuniDodatno() {
    let listaDodatno = ["Hidroizolacija", "Skidanje stare keramike", "Fugovanje epoksidnom masom"];
    let kontejner = document.getElementById("dodatno-div");

    for (let i = 0; i < listaDodatno.length; i++) {
        let div = document.createElement("div");
        div.className = "form-check";

        let input = document.createElement("input");
        input.type = "checkbox";
        input.name = "dodatno";
        input.id = "dodatno" + i;
        input.value = listaDodatno[i];
        input.className = "form-check-input";

        let label = document.createElement("label");
        label.htmlFor = "dodatno" + i;
        label.className = "form-check-label";
        label.textContent = listaDodatno[i];

        div.appendChild(input);
        div.appendChild(label);
        kontejner.appendChild(div);
    }
}

function ispisiKarticeUsluga() { // OVO SAM MORAO DA GELDAM NA YT KAKO SE RADI :P
    let nizUsluga = [
        { naziv: "Lepljenje podnih pločica", opis: "Sobe, hodnici, kuhinje i terase. Ravna podloga i tačne fuge.", cena: 1800 },
        { naziv: "Lepljenje zidnih pločica", opis: "Kupatila i kuhinje, sa hidroizolacijom i preciznim sečenjem.", cena: 1500 },
        { naziv: "Lepljenje mozaika", opis: "Tuš kabine, ukrasne trake i zidovi sa dekorom.", cena: 2500 }
    ];
    let kontejner = document.getElementById("usluge-lista");

    for (let i = 0; i < nizUsluga.length; i++) {
        let kolona = document.createElement("div");
        kolona.className = "col-md-4";

        let kartica = document.createElement("div");
        kartica.className = "usluga-box";

        let naslov = document.createElement("h3");
        naslov.textContent = nizUsluga[i].naziv;

        let opis = document.createElement("p");
        opis.textContent = nizUsluga[i].opis;

        let cena = document.createElement("div");
        cena.className = "usluga-cena";
        cena.textContent = "od " + nizUsluga[i].cena + " din/m²";

        kartica.appendChild(naslov);
        kartica.appendChild(opis);
        kartica.appendChild(cena);
        kolona.appendChild(kartica);
        kontejner.appendChild(kolona);
    }
}

//Provere
function postaviStatus(id, ispravno) {
    let polje = document.getElementById(id);
    let zvezdica = document.getElementById("z-" + id);

    if (ispravno) {
        polje.classList.remove("nevalidno");
        zvezdica.style.display = "none";
    } else {
        polje.classList.add("nevalidno");
        zvezdica.style.display = "inline";
    }
}

function proverImePrezime() {
    let vrednost = document.getElementById("ime").value;
    let regex = /^[A-ZČĆŠŽĐ][a-zčćšžđ]{2,14}(\s[A-ZČĆŠŽĐ][a-zčćšžđ]{2,14})?$/;
    return regex.test(vrednost);
}

function proveriTelefon() {
    let vrednost = document.getElementById("telefon").value;
    let regex = /^06[0-9]{7,8}$/;
    return regex.test(vrednost);
}

function proveriEmail() {
    let vrednost = document.getElementById("email").value;
    let regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/;
    return regex.test(vrednost);
}

function proveriDatum() {
    let vrednost = document.getElementById("datum").value;
    let regex = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/;

    if (!regex.test(vrednost)) {
        return false;
    }

    let danas = new Date();
    let unetiDatum = new Date(vrednost);

    return unetiDatum >= danas;
}

function proveriProstor() {
    let izabrano = document.querySelector('input[name="prostor"]:checked');

    if (izabrano == null) {
        return false;
    }

    let regex = /^(Stan|Kuća|Poslovni prostor)$/;
    return regex.test(izabrano.value);
}

function proveriSaglasnost() {
    return document.getElementById("saglasnost").checked;
}

function proveriUslugu() {
    return document.getElementById("usluga").value != "0";
}

//Provera gresaka
function proveriSve() {
    let greske = [];

    if (!proverImePrezime()) greske.push("Ime");
    if (!proveriEmail()) greske.push("Email");
    if (!proveriTelefon()) greske.push("Telefon");
    if (!proveriUslugu()) greske.push("Usluga");
    if (!proveriProstor()) greske.push("Prostor");
    if (!proveriDatum()) greske.push("Datum");
    if (!proveriSaglasnost()) greske.push("Saglasnost");

    let saglasnost = document.getElementById("saglasnost").checked;
    document.getElementById("dugme-posalji").disabled = !(saglasnost && greske.length === 0);
}

//Event Liseneri
document.getElementById("ime").addEventListener("blur", function () {
    postaviStatus("ime", proverImePrezime());
    proveriSve();
});

document.getElementById("email").addEventListener("blur", function () {
    postaviStatus("email", proveriEmail());
    proveriSve();
});

document.getElementById("telefon").addEventListener("blur", function () {
    postaviStatus("telefon", proveriTelefon());
    proveriSve();
});

document.getElementById("usluga").addEventListener("change", function () {
    postaviStatus("usluga", proveriUslugu());
    proveriSve();
});

document.getElementById("prostor-div").addEventListener("change", function () {
    postaviStatus("prostor-div", proveriProstor());
    proveriSve();
});

document.getElementById("datum").addEventListener("change", function () {
    postaviStatus("datum", proveriDatum());
    proveriSve();
});

document.getElementById("saglasnost").addEventListener("change", function () {
    postaviStatus("saglasnost", proveriSaglasnost());
    proveriSve();
});

document.getElementById("forma-zakazivanje").addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("dugme-posalji").textContent = "Uspešno Zakazano";
});

ispisiKarticeUsluga();
formaNapuniDodatno();
formaNapuniRadio();
oznaciObavezna();
formaNapuniUsluge();