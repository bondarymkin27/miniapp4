let user = null;
let offers = [];

function login() {
    user = document.getElementById("username").value;

    document.getElementById("login").style.display = "none";
    document.getElementById("app").style.display = "block";
}

function createOffer() {
    let want = document.getElementById("offer").value;
    let give = document.getElementById("give").value;

    let offer = {
        user: user,
        want: want,
        give: give
    };

    offers.push(offer);
    renderOffers();
}

function renderOffers() {
    let container = document.getElementById("offers");
    container.innerHTML = "";

    offers.forEach(o => {
        let div = document.createElement("div");

        div.innerHTML = `
            <p><b>${o.user}</b></p>
            <p>Wants: ${o.want}</p>
            <p>Gives: ${o.give}</p>
            <button>🤝 Deal</button>
        `;

        container.appendChild(div);
    });
}