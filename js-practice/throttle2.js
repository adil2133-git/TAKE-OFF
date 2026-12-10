function throttle2(callback, delay) {
    let isWaiting = false

    return function () {
        if (isWaiting) return;

        callback()

        isWaiting = true

        setTimeout(() => {
            isWaiting = false
        }, delay)
    }
}

function greet() {
    console.log("Hello!");
}

const throttledGreet = throttle2(greet, 2000);

throttledGreet()
throttledGreet()
throttledGreet()
throttledGreet()
throttledGreet()