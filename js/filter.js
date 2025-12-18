function loadCategories(categories)
{
    const select = document.getElementById("category-select");
    if(!select) return; // guard

    select.innerHTML = `<option value="0">Show All</option>`;

    categories.forEach(c => {
        const option = document.createElement("option");
        option.value = c.categoryId;
        option.innerText = c.name;
        select.appendChild(option);
    })
}

document.addEventListener("DOMContentLoaded", () => {
})
