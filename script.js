let selectedMode = "train";

function selectMode(mode) {
    selectedMode = mode;

    document.querySelectorAll(".tab").forEach(tab => {
        tab.classList.remove("active");
    });

    event.target.classList.add("active");

    const numberInput = document.getElementById("number");

    if (numberInput) {
        numberInput.placeholder =
            mode === "train" ? "Enter Train Number" : "Enter Bus Number";
    }
}

function searchTravel() {
    const from = document.getElementById("from").value.trim();
    const to = document.getElementById("to").value.trim();

    if (!from || !to) {
        alert("Please enter both From and To locations.");
        return;
    }

    alert("Search: " + from + " to " + to +
          "\nLive results integration will be added next.");
}

function searchNumber() {
    const number = document.getElementById("number").value.trim();

    if (!number) {
        alert("Please enter a " + selectedMode + " number.");
        return;
    }

    const page = selectedMode === "train" ? "train.html" : "bus.html";

    window.location.href = page + "?number=" + encodeURIComponent(number);
}