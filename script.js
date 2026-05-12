function search() {

    let input = document.getElementById("searchInput").value.toLowerCase();

    if(input.includes("beach")) {
        alert("Showing beach recommendations");
    }

    else if(input.includes("temple")) {
        alert("Showing temple recommendations");
    }

    else if(input.includes("country")) {
        alert("Showing country recommendations");
    }

    else {
        alert("No results found");
    }
}

function clearResults() {
    document.getElementById("searchInput").value = "";
}