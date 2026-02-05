// Category filtering
const categoryButtons = document.querySelectorAll(".category-btn");
const productCards = document.querySelectorAll(".product-card");

categoryButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        categoryButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const category = btn.dataset.category;
        productCards.forEach(card => {
            card.classList.toggle(
                "hidden",
                category !== "all" && card.dataset.category !== category
            );
        });
    });
});