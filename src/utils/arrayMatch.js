import React from 'react';

export default function arraysEqual(arr1, arr2) {
  // Step 1: Check if arrays have the same length
  if (arr1.length !== arr2.length) {
    return false;
  }

  // Step 2: Helper function to compare the contents
  function objectsEqual(obj1, obj2) {
    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);

    if (keys1.length !== keys2.length) {
      return false;
    }

    for (const key of keys1) {
      if (obj1[key] !== obj2[key]) {
        return false;
      }
    }

    return true;
  }

  // Step 3: Compare the contents element by element
  for (let i = 0; i < arr1.length; i++) {
    if (!objectsEqual(arr1[i], arr2[i])) {
      return false;
    }
  }

  return true;
}
