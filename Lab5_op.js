function asyncFilterCallback(array, check, callback) {
    let result = [];
    let completed = 0;

    array.forEach(item => {
        setTimeout(() => {
            if (check(item)) {
                result.push(item);
            }

            completed++;

            if (completed === array.length) {
                callback(result);
            }
        }, 100);
    });
}

function asyncFilterPromise(array, check, signal) {
    return new Promise((resolve, reject) => {

        if (signal?.aborted) {
            reject("Операцію скасовано");
            return;
        }

        let result = [];
        let completed = 0;

        array.forEach(item => {

            setTimeout(() => {

                if (signal?.aborted) {
                    reject("Операцію скасовано");
                    return;
                }

                if (check(item)) {
                    result.push(item);
                }

                completed++;

                if (completed === array.length) {
                    resolve(result);
                }

            }, 100);

        });
    });
}

const numbers = [1, 2, 3, 4, 5, 6];

asyncFilterCallback(
    numbers,
    x => x % 2 === 0,
    result => {
        console.log(result);
    }
);

asyncFilterPromise(
    numbers,
    x => x > 3
)
.then(result => {
    console.log(result);
})
.catch(error => {
    console.log(error);
});

async function runExample() {
    try {
        const result = await asyncFilterPromise(
            numbers,
            x => x < 5
        );

        console.log(result);

    } catch (error) {
        console.log(error);
    }
}

runExample();

const controller = new AbortController();

asyncFilterPromise(
    numbers,
    x => x % 2 === 0,
    controller.signal
)
.then(result => {
    console.log(result);
})
.catch(error => {
    console.log(error);
});

setTimeout(() => {
    controller.abort();
}, 50);