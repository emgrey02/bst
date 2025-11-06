export function mergeSort(arr) {
	// base case
	if (arr.length === 1) {
		return arr;
	}

	let copy1 = arr.slice();
	let copy2 = arr.slice();

	let newLength = arr.length / 2;

	let leftHalf = copy1.slice(0, newLength);
	let rightHalf = copy2.slice(newLength);

	const merge = (arr1, arr2) => {
		let newArray = [];

		// as long as each side has items
		while (arr1.length && arr2.length) {
			// compare first value of each array
			// if smaller, add to newArray and remove from where it came from
			if (arr1[0] < arr2[0]) {
				newArray.push(arr1.shift());
				// remove duplicate
			} else if (arr1[0] == arr2[0]) {
				arr1.shift();
			} else {
				newArray.push(arr2.shift());
			}
		}

		// deal with leftover items
		while (arr1.length) {
			newArray.push(arr1.shift());
		}

		while (arr2.length) {
			newArray.push(arr2.shift());
		}

		return newArray;
	};

	let merged = merge(mergeSort(leftHalf), mergeSort(rightHalf));

	return merged;

	//keep spliting until base case reached
	//compare when down to two values, put smaller number into new array
}
