function shuffle(array) {
  let currentIndex = array.length;
  let randomIndex;
  // While there remain elements to shuffle.
  while (currentIndex !== 0) {
    // Pick a remaining element.
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex]
    ];
  }
  return array;
}

export function groupLists(array) {
  // NOTE: This function was written specifically for this program and the number of images at the time of development
  // so, it should be updated with significant increase of images
  const newArray = [...array];

  const length = Math.round(array.length / 2);
  const groupedArray = Array.from({ length }, () => []);

  newArray.forEach((item, index) => {
    if (item.rows >= 2) {
      const itemPos = groupedArray.findIndex((arr) => arr.length == 0);

      if (itemPos >= 0) {
        groupedArray[itemPos].push(newArray[index]);
        return;
      } else if (itemPos < 0 && item.rows == 2) {
        const _itemPos = groupedArray.findIndex(
          (arr) => arr.length == 1 && arr[0] == 2
        );
        if (_itemPos > -1) {
          groupedArray[_itemPos].push(newArray[index]);
        }
      } else {
        // groupedArray.push([newArray[index]]);
      }
    } else {
      let done = false;
      groupedArray.forEach((arr, i) => {
        if (done) return;

        if (arr.length == 1 && arr[0].rows == 3) {
          groupedArray[i].push(newArray[index]);
          done = true;
          return;
        }

        if (arr.length < 3 && arr.length > 0 && arr[0].rows == 2) {
          groupedArray[i].push(newArray[index]);
          done = true;
          return;
        }
        if (arr[0]?.rows == 1 && arr.length < 4) {
          groupedArray[i].push(newArray[index]);
          done = true;
        }
      });
    }
  });

  const result = [];

  Array.from(Array(3)).forEach((_, i) => {
    groupedArray.forEach((arr) => {
      if (!arr[i]) return;
      result.push(arr[i]);
    });
  });

  return result;
}

function ListFunctions() {
  Array.prototype.shuffle = shuffle;
}

export default ListFunctions;
