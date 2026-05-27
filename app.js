function addDay() {
    const title = document.getElementById("dayTitle").value;
    const desc = document.getElementById("dayDesc").value;
    const container = document.getElementById("daysContainer");

    if (title === "" || desc === "") {
        alert("Please fill all fields");
        return;
    }

    const card = document.createElement("div");
    card.classList.add("day-card");

    card.innerHTML = `
        <h2>${title}</h2>
        <p>${desc}</p>
        <div class="btn-group">
            <button onclick="editDay(this)">Edit</button>
            <button onclick="deleteDay(this)" class="delete-btn">Delete</button>
        </div>
    `;

    container.appendChild(card);

    document.getElementById("dayTitle").value = "";
    document.getElementById("dayDesc").value = "";
}

function deleteDay(button) {
    button.parentElement.parentElement.remove();
}

function editDay(button) {
    const card = button.parentElement.parentElement;
    const title = card.querySelector("h2");
    const desc = card.querySelector("p");

    const newTitle = prompt("Edit title:", title.innerText);
    const newDesc = prompt("Edit description:", desc.innerText);

    if (newTitle !== null && newDesc !== null) {
        title.innerText = newTitle;
        desc.innerText = newDesc;
    }
}