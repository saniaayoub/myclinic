const getErrorMessage = (error) => {
  if (error?.response?.data?.header?.msg === "Validation errors") {
    console.log(error)
    return error?.response?.data?.body[0]?.msg;
  }

  // return error?.response?.data?.header?.msg || "Something went wrong";
};

export default getErrorMessage;
