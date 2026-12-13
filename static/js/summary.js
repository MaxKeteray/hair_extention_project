(function () {
    const form = document.querySelector("#book-form");
    if (!form) return;

    const planEl = document.querySelector('[data-summary="service"]');
    const priceEl = document.querySelector('[data-summary="price"]');
    const timeEl = document.querySelector('[data-summary="time"]');


    function updateSummary() {
        const service = form.querySelector('input[name="service"]:checked');
        planEl.textContent = service ? service.dataset.title : "Виберіть послугу";
        priceEl.textContent = service ? service.dataset.price : "—";
    }

    form.addEventListener("change", updateSummary);
    updateSummary();
})();