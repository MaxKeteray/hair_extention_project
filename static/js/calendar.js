(function () {
    const calendar = document.querySelector(".calendar");
    if (!calendar) return;

    const daysBox = calendar.querySelector("[data-calendar-days]");
    const titleEl = calendar.querySelector("[data-calendar-title]");
    const prevBtn = calendar.querySelector("[data-calendar-prev]");
    const nextBtn = calendar.querySelector("[data-calendar-next]");
    const input = calendar.querySelector("[data-calendar-input]");

    const workingDays = (calendar.dataset.workingDays || "2,3,4,5,6")
        .split(",")
        .map(Number);


    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const state = {
        year: today.getFullYear(),
        month: today.getMonth(),   
        selected: null,            
    };

    function toValue(date) {
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${date.getFullYear()}-${month}-${day}`;
    }

    function render() {
        daysBox.replaceChildren();

        const firstDay = new Date(state.year, state.month, 1);
        titleEl.textContent = firstDay.toLocaleDateString("uk-UA", {
            month: "long",
            year: "numeric",
        });

        const daysInMonth = new Date(state.year, state.month + 1, 0).getDate();
        const offset = (firstDay.getDay() + 6) % 7;

        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(state.year, state.month, day);
            const value = toValue(date);

            const button = document.createElement("button");
            button.type = "button";
            button.className = "calendar-day";
            button.textContent = day;
            button.dataset.date = value;
            button.setAttribute(
                "aria-label",
                date.toLocaleDateString("uk-UA", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                })
            );
            button.setAttribute("aria-pressed", String(value === state.selected));
            button.disabled = date < today || !workingDays.includes(date.getDay());

            if (day === 1) button.style.gridColumnStart = offset + 1;

            daysBox.appendChild(button);
        }

        const viewed = state.year * 12 + state.month;
        const current = today.getFullYear() * 12 + today.getMonth();
        prevBtn.disabled = viewed <= current;
    }

    function changeMonth(delta) {
        const target = new Date(state.year, state.month + delta, 1);
        state.year = target.getFullYear();
        state.month = target.getMonth();
        render();
    }

    function selectDate(button) {
        state.selected = button.dataset.date;
        input.value = state.selected;

        daysBox
            .querySelectorAll("[aria-pressed='true']")
            .forEach((b) => b.setAttribute("aria-pressed", "false"));
        button.setAttribute("aria-pressed", "true");

        input.dispatchEvent(new Event("change", { bubbles: true }));
    }

    daysBox.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-date]");
        if (!button || button.disabled) return;
        selectDate(button);
    });

    prevBtn.addEventListener("click", () => changeMonth(-1));
    nextBtn.addEventListener("click", () => changeMonth(1));

    render();
})();