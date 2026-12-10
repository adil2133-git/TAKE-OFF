function throttle(callback, delay){
    let isWaiting = false

    return function(){
        if (isWaiting) return;

            callback()

            isWaiting = true;

            setTimeout(() => {
                isWaiting = false
            }, delay)
    }
}

