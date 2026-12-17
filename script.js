const arr = [1, 2, 3, 4, 1, 0, 2, 2];

const divide = (arr, n) => {
  // Write your code here
  arr = Number(arr);
  let dividedArr = [];
  let arrToBeAdded = [];
  let total = 0;
  if(arr !== null && n !== null) {
	for(let i=0; i<=arr.length-1; i++) {
	total += arr[i];
	if(total <= n) {
		arrToBeAdded.push(arr[i]);
	} else {
		dividedArr.push(arrToBeAdded);
		arrToBeAdded = [];
		total = 0;
		i--;
	}
  }
  dividedArr.push(arrToBeAdded);
  return dividedArr;
  }  
};

const n = prompt("Enter n: ");
alert(JSON.stringify(divide(arr, n)));
