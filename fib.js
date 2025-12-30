function fib(n) {
    const arr = [0, 1];

    if(n <= 0) return [];
    if(n === 1) return [0];
    if(n === 2) return arr;

    for(let i = 2; i < n; i++){
        arr.push(arr[i - 1] + arr[i - 2])
    }

    console.log(arr)
    return ;
}


function fibRec(n) {
    if(n <= 0) return [];
    if(n === 1) return [0];
    if(n === 2) return [0, 1];

    const arr = fibRec(n - 1);

    return [...arr, arr[arr.length - 1] + arr[arr.length - 2]];

}



