export const formatMobileNumber = mobileNo => {
  if (!mobileNo) return '';

  const str = mobileNo.toString().replace(/\s+/g, ''); // remove all spaces

  return `${str.substring(0, 3)} ${str.substring(3, 6)} ${str.substring(
    6,
    9,
  )} ${str.substring(9)}`;
};
