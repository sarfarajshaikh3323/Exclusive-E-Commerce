
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
});
function showAllCards() {
    document.querySelectorAll('.extra-card').forEach(card => {
        card.classList.remove('hidden');
    });
}