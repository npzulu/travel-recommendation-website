
function search() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let resultDiv = document.getElementById("results");

    resultDiv.innerHTML = "";

    if (input.includes("temple")) {
        resultDiv.innerHTML = `
            <h2>Temple Recommendations</h2>
            <img src="images/temple1.jpg" width="300">
            <img src="images/temple2.jpg" width="300">
        `;
    }

    else if (input.includes("beach")) {
        resultDiv.innerHTML = `
            <h2>Beach Recommendations</h2>
            <img src="images/beach1.jpg" width="300">
            <img src="images/beach2.jpg" width="300">
        `;
    }
    else if (input.includes("country")) {
        resultDiv.innerHTML = `
            <h2>Country Recommendations</h2>
            <img src="images/country1.jpg" width="300">
            <img src="images/country2.jpg" width="300">
        `;
    }

    else {
        resultDiv.innerHTML = "<p>No results found</p>";
    }
}

function clearResults() {
    document.getElementById("searchInput").value = "";
    document.getElementById("results").innerHTML = "";
}
function clearResults() {
    document.getElementById("searchInput").value = "";
}
