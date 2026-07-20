function calculate() {

    const lastPeriod =
        document.getElementById("lastPeriod").value;

    const cycleLength =
        Number(document.getElementById("cycleLength").value);

    if (!lastPeriod) {

        alert("Please select a date 🌷");
        return;
    }

    if (cycleLength == 0) {
        alert("Please enter Cycle length 💀")
        return;
    }


    let startDate = new Date(lastPeriod);

    let nextPeriod = new Date(startDate);

    nextPeriod.setDate(
        startDate.getDate() + cycleLength
    );

    let fertileStart = new Date(startDate);

    fertileStart.setDate(
        startDate.getDate() +
        cycleLength - 19
    );

    let fertileEnd = new Date(startDate);

    fertileEnd.setDate(
        startDate.getDate() +
        cycleLength - 13
    );

    window.location.href =
        "result.html?next=" + encodeURIComponent(nextPeriod.toDateString()) +
        "&start=" + encodeURIComponent(fertileStart.toDateString()) +
        "&end=" + encodeURIComponent(fertileEnd.toDateString());





    localStorage.setItem(
        "lastPeriod",
        lastPeriod
    );

    localStorage.setItem(
        "cycleLength",
        cycleLength
    );
}

// window.onload = () => {

//     document.getElementById(
//             "lastPeriod"
//         ).value =
//         localStorage.getItem("lastPeriod") || "";

//     document.getElementById(
//             "cycleLength"
//         ).value =
//         localStorage.getItem("cycleLength") || 28;
// }

function resetForm() {
    alert("Reset");
    document.getElementById("lastPeriod").value = "";
    document.getElementById("cycleLength").value = 25;
    document.getElementById("result").innerHTML = "";
}



window.onload = function() {

    const params = new URLSearchParams(window.location.search);

    if (params.get("reset") === "true") {

        document.getElementById("lastPeriod").value = "";

        document.getElementById("cycleLength").value = "0";

    }

};