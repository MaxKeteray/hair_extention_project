(function () {
    const slots = document.querySelector("[data-slots]");
    const dateInput = document.querySelector("[data-calendar-input]");
    if (!slots || !dateInput) return;

    const dateTitle = slots.querySelector("[data-slots-date]");
    const list = slots.querySelector("[data-slots-list]");

    function formatDate(value) {
        const [year, month, day] = value.split("-").map(Number);
        const date = new Date(year, month - 1, day);   
        const weekday = date.toLocaleDateString("uk-UA", { weekday: "long" });
        const rest = date.toLocaleDateString("uk-UA", { day: "numeric", month: "long" });
        return `${weekday}, ${rest}`;
    }

    async function loadSlots(date) {
        const all = ["10:00", "11:30", "14:00", "15:30"];
        const busy = ["15:30"];   
        return all.map((time) => ({ time, available: !busy.includes(time) }));
    }

    function renderMessage(text) {
        const message = document.createElement("p");
        message.className = "slots-empty";
        message.textContent = text;
        list.replaceChildren(message);
    }

    function renderSlots(items) {
        if (!items.some((item) => item.available)) {
            renderMessage("No times available on this day. Please choose another date.");
            return;
        }
        const tiles = items.map(({ time, available }) => {
            const label = document.createElement("label");
            label.className = "slot";

            const input = document.createElement("input");
            input.className = "slot-input";
            input.type = "radio";
            input.name = "time";
            input.value = time;
            input.disabled = !available;

            const text = document.createElement("span");
            text.className = "slot-label";
            text.textContent = time;

            label.append(input, text);
            return label;
        });
        list.replaceChildren(...tiles);
    }

    async function onDateChange() {
        const date = dateInput.value;
        dateTitle.textContent = formatDate(date);
        renderMessage("Loading times…");

        try {
            const items = await loadSlots(date);
            if (dateInput.value !== date) return;
            renderSlots(items);
        } catch (error) {
            renderMessage("Could not load times. Please try again.");
        }

        list.dispatchEvent(new Event("change", { bubbles: true }));
    }

    dateInput.addEventListener("change", onDateChange);
})();