const getDoctorClinicId = (clinicDetails, index, role) => {
  if (role === 'PA') {
    return clinicDetails[index]?.doctorClinicId;
  } else {
    // console.log(clinicDetails,'Doctor')
    const [clinic] = clinicDetails || [];
    return clinic?.doctorClinicId;
  }
};

export default getDoctorClinicId;
