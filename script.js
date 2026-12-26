
// SELECT BUTTONS

const monthlyBtn = document.getElementById("monthly");
const yearlyBtn = document.getElementById("yearly");


// SELECT ALL PRICES AND LABELS

const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");
const notes = document.querySelectorAll(".billing-note");


// CHANGE BILLING PERIOD

function setPeriod(period) {

    // UPDATE PRICES

    prices.forEach(function(price) {

        price.textContent = Number(
            price.dataset[period]
        ).toLocaleString("en-IN");

    });


    // UPDATE PRICE LABELS

    units.forEach(function(unit) {

        unit.textContent =
            period === "monthly"
            ? "per month"
            : "per year";

    });


    // UPDATE BILLING NOTES

    notes.forEach(function(note) {

        note.textContent =
            period === "monthly"
            ? "Billed monthly"
            : "Billed annually";

    });


    // UPDATE BUTTON STATUS

    monthlyBtn.classList.toggle(
        "active",
        period === "monthly"
    );

    yearlyBtn.classList.toggle(
        "active",
        period === "yearly"
    );


    monthlyBtn.setAttribute(
        "aria-pressed",
        String(period === "monthly")
    );

    yearlyBtn.setAttribute(
        "aria-pressed",
        String(period === "yearly")
    );

}


// MONTHLY BUTTON EVENT

monthlyBtn.addEventListener("click", function() {

    setPeriod("monthly");

});


// YEARLY BUTTON EVENT

yearlyBtn.addEventListener("click", function() {

    setPeriod("yearly");

});


// PLAN BUTTONS

document.querySelectorAll(".plan-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        const plan = button.dataset.plan;

        alert("You selected the " + plan + " plan!");

    });

});


// INITIAL DISPLAY

setPeriod("monthly");
