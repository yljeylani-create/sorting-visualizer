// Each sort is a generator that changes the array in place and yields the
// positions it just touched, so the page can draw every step.
const Sorts = {
  *bubble(a) {
    for (let end = a.length - 1; end > 0; end--) {
      let swapped = false;
      for (let i = 0; i < end; i++) {
        if (a[i] > a[i + 1]) {
          [a[i], a[i + 1]] = [a[i + 1], a[i]];
          swapped = true;
        }
        yield [i, i + 1];
      }
      if (!swapped) return;
    }
  },

  *insertion(a) {
    for (let i = 1; i < a.length; i++) {
      for (let j = i; j > 0 && a[j - 1] > a[j]; j--) {
        [a[j - 1], a[j]] = [a[j], a[j - 1]];
        yield [j - 1, j];
      }
    }
  },

  *merge(a, start = 0, end = a.length) {
    if (end - start < 2) return;
    const mid = (start + end) >> 1;
    yield* Sorts.merge(a, start, mid);
    yield* Sorts.merge(a, mid, end);
    const left = a.slice(start, mid);
    const right = a.slice(mid, end);
    for (let k = start, i = 0, j = 0; k < end; k++) {
      const takeLeft = j >= right.length || (i < left.length && left[i] <= right[j]);
      a[k] = takeLeft ? left[i++] : right[j++];
      yield [k];
    }
  },

  *quick(a, low = 0, high = a.length - 1) {
    if (low >= high) return;
    // A middle pivot keeps already sorted input fast.
    const pivot = a[(low + high) >> 1];
    let i = low;
    let j = high;
    while (i <= j) {
      while (a[i] < pivot) i++;
      while (a[j] > pivot) j--;
      if (i <= j) {
        [a[i], a[j]] = [a[j], a[i]];
        yield [i, j];
        i++;
        j--;
      }
    }
    yield* Sorts.quick(a, low, j);
    yield* Sorts.quick(a, i, high);
  },
};
