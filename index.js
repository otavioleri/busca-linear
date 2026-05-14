function buscalinear(arr, alvo) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === alvo) {
            return i;
        }
    }
    return -1;
}

const lista = [10, 50, 30, 70, 80, 20];
console.log(buscalinear(lista, 30));
console.log(buscalinear(lista, 99));