const { performance } = require('perf_hooks');

// 1. Пузырьковая сортировка
function bubbleSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n; i++) {
        let swapped = false;
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                const temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true;
            }
        }
        if (!swapped) break;
    }
    return arr;
}

// 2. Быстрая сортировка (Схема Хоара)
function quicksort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        const pIndex = partition(arr, low, high);
        quicksort(arr, low, pIndex);
        quicksort(arr, pIndex + 1, high);
    }
    return arr;
}

function partition(arr, low, high) {
    const mid = Math.floor(low + (high - low) / 2);
    const pivot = arr[mid];
    let i = low - 1;
    let j = high + 1;

    while (true) {
        do { i++; } while (arr[i] < pivot);
        do { j--; } while (arr[j] > pivot);
        if (i >= j) return j;
        const temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
}

// 3. Сортировка слиянием
function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    const result = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }
    while (i < left.length) result.push(left[i++]);
    while (j < right.length) result.push(right[j++]);
    return result;
}

// 4. Встроенная сортировка
function builtinSort(arr) {
    return arr.sort((a, b) => a - b);
}

// Алгоритмы поиска
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) return i;
    }
    return -1;
}

function binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        else if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

// Генератор данных
function generateArray(size) {
    const arr = new Array(size);
    for (let i = 0; i < size; i++) {
        arr[i] = Math.floor(Math.random() * 1000000) + 1;
    }
    return arr;
}

function copyArray(arr) {
    return arr.slice();
}

// Единый бенчмарк
function runBenchmark(sortFunc, size, reps = 5, warmup = 3) {
    for (let i = 0; i < warmup; i++) {
        const arr = generateArray(size);
        sortFunc(copyArray(arr));
    }
    const times = [];
    for (let r = 0; r < reps; r++) {
        const arr = generateArray(size);
        const start = performance.now();
        sortFunc(arr);
        const end = performance.now();
        times.push(end - start);
    }
    return times.reduce((a, b) => a + b, 0) / times.length;
}

function main() {
    // ИСПРАВЛЕНО: Теперь массив с размерами объявлен корректно
    const sizes = [1000, 5000, 10000, 50000, 100000];

    console.log("======================================================================");
    console.log("РЕЗУЛЬТАТЫ ТЕСТИРОВАНИЯ JAVASCRIPT (время в миллисекундах)");
    console.log("======================================================================");
    console.log();
    console.log("--- АЛГОРИТМЫ СОРТИРОВКИ (Идет расчет) ---");
    console.log();

    const bubbleTimes = [];
    for (let s of sizes) {
        console.log(`[Статус]: Расчет Пузырьковой сортировки для размера ${s} (5 повторений)...`);
        const t = runBenchmark(bubbleSort, s, 5);
        bubbleTimes.push(t);
    }

    const quickTimes = [];
    for (let s of sizes) {
        console.log(`[Статус]: Расчет Быстрой сортировки для размера ${s} (5 повторений)...`);
        const t = runBenchmark(quicksort, s, 5);
        quickTimes.push(t);
    }

    const mergeTimes = [];
    for (let s of sizes) {
        console.log(`[Статус]: Расчет сортировки Слиянием для размера ${s} (5 повторений)...`);
        const t = runBenchmark(mergeSort, s, 5);
        mergeTimes.push(t);
    }

    const builtinTimes = [];
    for (let s of sizes) {
        console.log(`[Статус]: Расчет Встроенной sort() для размера ${s} (5 повторений)...`);
        const t = runBenchmark(builtinSort, s, 5);
        builtinTimes.push(t);
    }

    console.log("\n".repeat(2));
    console.log("======================================================================");
    console.log("ФИНАЛЬНАЯ ТАБЛИЦА РЕЗУЛЬТАТОВ");
    console.log("======================================================================");
    console.log();

    let header = "Алгоритм".padEnd(22) + "| ";
    for (let s of sizes) header += s.toString().padStart(10) + " | ";
    console.log(header);
    console.log("-".repeat(90));

    let rowBubble = "Пузырьковая".padEnd(22) + "| ";
    for (let t of bubbleTimes) rowBubble += t.toFixed(2).padStart(10) + " | ";
    console.log(rowBubble);

    let rowQuick = "Быстрая".padEnd(22) + "| ";
    for (let t of quickTimes) rowQuick += t.toFixed(2).padStart(10) + " | ";
    console.log(rowQuick);

    let rowMerge = "Слиянием".padEnd(22) + "| ";
    for (let t of mergeTimes) rowMerge += t.toFixed(2).padStart(10) + " | ";
    console.log(rowMerge);

    let rowBuiltin = "std::sort".padEnd(22) + "| ";
    for (let t of builtinTimes) rowBuiltin += t.toFixed(2).padStart(10) + " | ";
    console.log(rowBuiltin);

    console.log();
    console.log("--- АЛГОРИТМЫ ПОИСКА (на массиве 100000 элементов) ---");
    console.log();

    const arr = generateArray(100000);
    const sortedArr = builtinSort(copyArray(arr));
    const targetLinear = -1;

    console.log("[Статус]: Расчет Линейного поиска (10 запусков)...");
    const linearTimes = [];
    for (let i = 0; i < 10; i++) {
        const start = performance.now();
        linearSearch(arr, targetLinear);
        const end = performance.now();
        linearTimes.push(end - start);
    }
    console.log(`Линейный поиск (худший случай): ${(linearTimes.reduce((a, b) => a + b, 0) / 10).toFixed(2)} мс`);

    console.log("[Статус]: Расчет Бинарного поиска (15 запусков)...");
    const binaryTimes = [];
    for (let i = 0; i < 15; i++) {
        const targetBinary = sortedArr[Math.floor(Math.random() * sortedArr.length)];
        const start = performance.now();
        binarySearch(sortedArr, targetBinary);
        const end = performance.now();
        binaryTimes.push(end - start);
    }
    console.log(`Бинарный поиск:                 ${(binaryTimes.reduce((a, b) => a + b, 0) / 15).toFixed(2)} мс`);

    console.log();
    console.log("======================================================================");
    console.log("ГОТОВО");
    console.log();

    const readline = require('readline').createInterface({
        input: process.stdin,
        output: process.stdout
    });
    readline.question('Для продолжения нажмите Enter...', () => readline.close());
}

main();
