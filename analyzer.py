import random
import time

symbols = ["Deer","Gourd","Rooster","Fish","Crab","Shrimp"]
history = []

while True:

    result = random.choice(symbols)
    history.append(result)

    if len(history) > 100:
        history.pop(0)

    count = {s: history.count(s) for s in symbols}

    sorted_symbols = sorted(count.items(), key=lambda x: x[1], reverse=True)

    hot = sorted_symbols[0][0]
    second = sorted_symbols[1][0]

    print("Main Signal:", hot)
    print("Second Signal:", second)
    print("History:", history)
    print("----------------")

    time.sleep(3)