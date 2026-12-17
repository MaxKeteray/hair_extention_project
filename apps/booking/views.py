from django.shortcuts import render,redirect



def booking(request):
    if request.method == "POST":
        # Перевірка даних
        # Перевірка доступності часу
        # Збереження заявки

        return redirect("requestReceived")

    return render(request, "pages/booking.html")


def request_received(request):
    return render(request, "pages/requestReceived.html")