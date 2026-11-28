// =================================
// ZYNO TECHNOLOGIES
// MAIN JAVASCRIPT
// =================================

document.addEventListener("DOMContentLoaded", function () {

    const trainTab = document.getElementById("trainTab");
    const busTab = document.getElementById("busTab");

    const searchForm = document.getElementById("searchForm");
    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");
    const searchMessage = document.getElementById("searchMessage");

    const currentYear = document.getElementById("currentYear");

    let selectedType = "train";

    // CURRENT YEAR

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // TRAIN TAB

    if (trainTab) {
        trainTab.addEventListener("click", function () {

            selectedType = "train";

            trainTab.classList.add("active");
            busTab.classList.remove("active");

            searchInput.placeholder = "Enter train number or name";

            searchMessage.textContent =
                "Enter a train number or name to search.";

            searchInput.value = "";
        });
    }

    // BUS TAB

    if (busTab) {
        busTab.addEventListener("click", function () {

            selectedType = "bus";

            busTab.classList.add("active");
            trainTab.classList.remove("active");

            searchInput.placeholder = "Enter bus number or route";

            searchMessage.textContent =
                "Enter a bus number or route to search.";

            searchInput.value = "";
        });
    }

    // SEARCH FORM

    if (searchForm) {

        searchForm
