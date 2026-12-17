(function () {
    const form = document.querySelector("#book-form");
    const slots = document.querySelector("[data-slots]");
    const dateInput = document.querySelector("[data-calendar-input]");
    if (!slots || !dateInput) return;
    if (!form) return;
    const dateTitle = slots.querySelector("[data-slots-date]");
    const list = slots.querySelector("[data-slots-list]");
    

    function formatDate(value) {
        const [year, month, day] = value.split("-").map(Number);
        const date = new Date(year, month - 1, day);   
        const weekday = date.toLocaleDateString("uk-UA", { weekday: "long" });
        const rest = date.toLocaleDateString("uk-UA", { day: "numeric", month: "long" });
        return `${weekday}, ${rest}`;
    }

    async function loadSlots(date, dataMinutes) {
        const now = new Date();
        const today = new Date(now);
        today.setHours(0, 0, 0, 0);
        
        const selectedDate = new Date(`${date}T00:00:00`);
        
        const isToday = today.getTime() === selectedDate.getTime();

        const workStart = "10:00";
        const workEnd = "19:00";
        const interval = 30;
        const startParts = workStart.split(":").map(Number);
        const [startHours, startMinutes] = startParts;
        const startTotalMinutes = startHours * 60 + startMinutes;

        const endParts = workEnd.split(":").map(Number);
        const [endHours, endMinutes] = endParts;
        const endTotalMinutes = endHours * 60 + endMinutes;
        
        const endWorkDate = new Date(selectedDate);
        endWorkDate.setHours(endHours, endMinutes, 0, 0);

        const all = [];
        for (let i = startTotalMinutes; endTotalMinutes > i; i += interval) {
            const hour = Math.floor(i / 60);
            const minute = i % 60;
            const time = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
            all.push(time);
        }
        
        const busy = [];
        
        return all.map((time) => {
            const timeParts = time.split(":").map(Number);
            const [timeHours, timeMinutes] = timeParts;

            const slotDate = new Date(selectedDate);
            slotDate.setHours(timeHours, timeMinutes, 0, 0);

            const endDate = new Date(slotDate);
            endDate.setMinutes(endDate.getMinutes() + dataMinutes);

            const exceedsWorkHours = endDate > endWorkDate;

            const overlapsBusy = busy.some((booking) => {
                const [busyStartHours, busyStartMinutes] = booking.start.split(":").map(Number);
                const [busyEndHours, busyEndMinutes] = booking.end.split(":").map(Number);
                const busyStart = new Date(selectedDate);
                const busyEnd = new Date(selectedDate);
                busyStart.setHours(busyStartHours, busyStartMinutes, 0, 0);
                busyEnd.setHours(busyEndHours, busyEndMinutes, 0, 0);
                return (slotDate < busyEnd && endDate > busyStart);
            });
            const isPast = isToday && slotDate <= now;
            
            return { time: time, available: !isPast && !overlapsBusy && !exceedsWorkHours};
        });
    }

    function renderMessage(text) {
        const message = document.createElement("p");
        message.className = "slots-empty";
        message.textContent = text;
        list.replaceChildren(message);
    }

    function renderSlots(items) {
        if (!items.some((item) => item.available)) {
            renderMessage("Немає вільного часу на цей день. Будь ласка, оберіть інший день.");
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

    function getCurrentService() {
        return form.querySelector('input[name="service"]:checked');
    }
    function isRequestOutdated(date,serviceValue) {
            const currentService = getCurrentService();
            if (!currentService) return true;
            return dateInput.value !== date || currentService.value !== serviceValue;
    }
    async function reloadSlots() {
        const date = dateInput.value;
        if (!date) return;
        const currentService = getCurrentService();
        if (!currentService) return;
        const value = currentService.value;
        
        const dataMinutes = Number(currentService.dataset.duration);
        if (!Number.isFinite(dataMinutes) || dataMinutes <= 0) {
            renderMessage("Не вдалося визначити тривалість послуги.");
            return;
        }
        
        dateTitle.textContent = formatDate(date);
        renderMessage("Завантаження…");   
        try {
            const items = await loadSlots(date, dataMinutes);   
            if (isRequestOutdated(date, value)) return;
            renderSlots(items);
        } catch (error) {
            if (isRequestOutdated(date, value)) return;
            renderMessage("Не можу завантажити час. Будь ласка, спробуйте ще раз.");  
        }
        list.dispatchEvent(new Event("change", { bubbles: true }));
    }

    dateInput.addEventListener("change", reloadSlots);
    form.querySelectorAll('input[name="service"]').forEach((input) => {
        input.addEventListener("change", reloadSlots);
    });
})();