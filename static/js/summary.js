(function () {
    const form = document.querySelector("#book-form");
    if (!form) return;

    const planEl = document.querySelector('[data-summary="service"]');
    const priceEl = document.querySelector('[data-summary="price"]');
    const timeEl = document.querySelector('[data-summary="time"]');
    const dayEl = document.querySelector('[data-calendar-input]');
    

    function prettyDay(value) {
        const [y, m, d] = value.split("-").map(Number);
        const date = new Date(y, m - 1, d);
        return date.toLocaleDateString("uk-UA", {
            weekday: "long",            
            day: "numeric",
            month: "long",
            year: "numeric",
        })

    }

    function updateSummary() {
        const service = form.querySelector('input[name="service"]:checked');

        planEl.textContent = service ? service.dataset.title : "Виберіть послугу";
        priceEl.textContent = service ? service.dataset.price : "—";
        
        const day = dayEl.value;
        const slot = form.querySelector('input[name="time"]:checked');

        if (!day) {
            timeEl.textContent = "Оберіть дату й час, коли вам зручно";
        } else if (!slot) {
            timeEl.textContent = prettyDay(day) + " · оберіть час, коли вам зручно";
        } else {
            timeEl.textContent = prettyDay(day) + " · " + slot.value;
        }
        
    }

    form.addEventListener("change", updateSummary);
    updateSummary();
})();