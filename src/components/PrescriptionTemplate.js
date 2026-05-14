// /**
//  * @typedef {Object} InvoiceItem
//  * @property {string} name - The name of the item.
//  * @property {number} quantity - The quantity of the item.
//  * @property {number} price - The price per item.
//  * @property {number} amount - The total amount for the item.
//  */

// /**
//  * @typedef {Object} precriptionData
//  * @property {string} invoiceNumber - The invoice number.
//  * @property {string} storeName - The name of the store.
//  * @property {string} billedTo - The name of the customer or entity being billed.
//  * @property {string} status - The current status of the invoice.
//  * @property {string} invoiceDate - The date of the invoice.
//  * @property {InvoiceItem[]} items - The list of items in the invoice.
//  * @property {number} grossAmount - The total gross amount.
//  * @property {number} discountAmount - The discount applied to the invoice.
//  * @property {number} netAmount - The final amount after discounts.
//  */

const PrescriptionTemplate = precriptionData => {
  const medication = precriptionData?.medList?.map((item, index) => {
    return `<tr>
        <td style="width: 15%">${item?.srNo}</td>
        <td style="width: 40%">${item?.medName}</td>
        <td style="width: 30%">${item?.frequency}</td>
        <td style="width: 15%; text-align: left">${item?.duration}</td>
      </tr>
      <tr>
        <td colspan="4" class="remarkRow">
          <div class="remarksContainer">
            <span style="width: 15%" class="remark-heading"
              >Remarks:</span
            >
            <span class="remarksContent">
              ${item?.remarks}
            </span>
          </div>
        </td>
      </tr>`;
  });

  const labTests = precriptionData?.labTestList?.map((item, index) => {
    return `  <tr>
                <td style="width: 15%">${item?.srNo}</td>
                <td style="width: 40%">${item?.testName}</td>
                <td style="width: 45%">${item?.remarks}</td>
              </tr>
             `;
  });

  const radioTests = precriptionData?.radioTestList?.map((item, index) => {
    return `  <tr>
                <td style="width: 15%">${item?.srNo}</td>
                <td style="width: 40%">${item?.testName}</td>
                <td style="width: 45%">${item?.remarks}</td>
              </tr>
             `;
  });

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Noto+Sans:ital,wght@0,100..900;1,100..900&display=swap"
      rel="stylesheet"
    />
    <!-- <link rel="stylesheet" href="./index.css" /> -->
    <title>Desktop Prescription Invoice</title>
    <style>
      :root {
        --main-color: #545766;
        --primary-color: #2960ec;
        --dark-text-color: #141519;
        --text-color: #3e414c;
        --secondary-color: #9ea2b3;
      }
      * {
        padding: 0;
        margin: 0;
        box-sizing: border-box;
        font-size: 12px;
        color: var(--main-color);
      }

      /*Regular (normal): 400
    Medium: 500
    SemiBold: 600
    Bold: 700*/
      /* === utility classes for font family ===*/
      .fw-400 {
        font-family: "Noto Sans", serif;
        font-family: 400;
      }
      .fw-500 {
        font-family: "Noto Sans", serif;
        font-family: 500;
      }
      .fw-600 {
        font-family: "Noto Sans", serif;
        font-family: 600;
      }

      .fw-700 {
        font-family: "Noto Sans", serif;
        font-family: 700;
      }
      p,
      span {
        font-family: "Noto Sans";
        font-weight: 400;
      }

      .pt-26 {
        padding-top: 26px;
      }

      /* .table > :not(caption) {
    padding: 0.5rem 0.54rem !important;
  } */
      .blur-back-drop {
        filter: blur(15px) !important;
      }
      .common-box-shadow {
        box-shadow: 7px 10px 84.9000015258789px 0px #00000026;
      }

      p,
      label,
      thead,
      tbody,
      td,
      tr,
      th {
        color: var(--main-color);
      }
      th,
      td {
        font-size: 16px;
      }
      p {
        margin: 0;
        padding: 0;
      }
      .Toastify__toast-container {
        z-index: 999999999999 !important;
      }
      /* Reset table styles */
      table {
        border-collapse: collapse; /* Remove cell spacing and borders */
        border-spacing: 0; /* Ensure no spacing between cells */
        width: 100%; /* Optional: full width */
        background-color: transparent; /* Remove background color */
        margin: 0; /* Reset margin */
        padding: 0; /* Reset padding */
      }

      th,
      td {
        border: none; /* Remove borders around cells */
        padding: 0; /* Remove default padding */
        margin: 0; /* Remove default margin */
        background-color: transparent; /* Ensure no background color */
      }

      @media (min-width: 992px) {
        .container {
          max-width: 950px !important;
        }
      }
      .container {
        max-width: 700px !important;
      }
      @media print {
        .common-box-shadow {
          box-shadow: none;
        }

        .print-content {
          display: block !important;
          width: 210mm; /* Width of A4 page */
          margin: 0 auto;
          margin-top: 2rem; /* Optional spacing before content */
          box-shadow: none !important;
          page-break-inside: avoid; /* Prevent splitting content */
          padding: 20mm 10mm; /* Padding inside the content (top, bottom, left, right) */
        }

        @page {
          size: A4; /* Standard A4 size */
          margin: 10mm 10mm; /* Margin outside the content (top & bottom, left & right) */
        }

        html,
        body {
          height: auto; /* Allow height to adjust based on content */
          margin: 0 !important;
          padding: 0 !important;
          overflow: visible !important; /* Ensure visibility */
        }
      }

      /* Print Styles */
      @media print {
        body {
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        /* Common Print Styles */
        main {
          max-width: 100%;
          padding: 64px;
        }

        th,
        td {
          font-size: 14px;
          padding: 14px;
        }

        /* A5 Size Adjustments */
        @media print and (min-width: 148mm) and (max-width: 210mm) {
          th,
          td {
            font-size: 12px;
            padding: 12px;
          }
        }

        /* A4 Size Adjustments */
        @media print and (min-width: 210mm) and (max-width: 297mm) {
        }

        /* A2 Size Adjustments */
        @media print and (min-width: 420mm) and (max-width: 594mm) {
          th,
          td {
            font-size: 24px;
            padding: 24px;
          }
        }

        /* A1 Size Adjustments */
        @media print and (min-width: 594mm) and (max-width: 841mm) {
          th,
          td {
            font-size: 36px;
            padding: 36px;
          }
        }

        /* A0 Size Adjustments */
        @media print and (min-width: 841mm) {
          th,
          td {
            font-size: 48px;
            padding: 48px;
          }
        }

        /* Thermal Paper Adjustments */
        @media print and (max-width: 210mm) {
          th,
          td {
            font-size: 10px;
            padding: 8px;
          }
        }
      }

      ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      p {
        margin: 0;
        padding: 0;
      }
      body {
        font-family: Arial, sans-serif;
      }
      .main-desktop {
        padding: 25px;
        min-height: 100vh;
        display: flex;
        justify-content: space-between;
      }
      .wrapper {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        max-width: 795px;
        margin: auto;
      }
      .header {
        display: flex;
        justify-content: flex-start;
        padding: 10px;

        padding-left: 0;
      }
      .header h1 {
        font-size: 16px;
        font-weight: 600;
        line-height: 24px;
        color: var(--text-color);
      }
      .table-wrapper {
        margin-top: 2.5rem;
      }
      table {
        width: 100%;
        border-collapse: collapse;
      }

      .headingRow {
        border-top: 2px solid var(--secondary-color) !important;
        border-bottom: 2px solid var(--secondary-color);
      }
      th,
      td {
        padding: 8px;
        text-align: left;
      }

      .remarksContainer {
        display: flex;
      }
      .remarksContent {
        color: var(--main-color);
        font-family: "Noto Sans", serif;
        line-height: 16px;
        font-size: 10px;
        flex: 1;
      }
      .bottomInfo-wrapper {
        padding-top: 2.5rem;
        display: flex;
        justify-content: space-between;
      }
      .description-wrapper {
        margin-top: 4rem;
      }
      .down-description {
        margin-top: 2rem;
        text-align: center;
      }
      /* sinfle info */
      .single-info {
        display: flex;
        align-items: center;
        gap: 1rem;
      }
      .single-info > h3 {
        min-width: 116px !important;
        flex-shrink: 0;
        font-size: 14px;
        line-height: 26px;
        font-weight: 600;
        color: var(--main-color);
      }
      .single-info p {
        font-size: 14px;
        margin-bottom: 0px;
        /* text-align: right; */
      }

      .justify-content-center {
        justify-content: space-between;
      }
      .main-info {
        display: flex;
        flex-wrap: wrap;
      }
      .main-info li {
        margin-top: 2px;
        width: 50%;
      }
      .headingRow {
        border-top: 1px solid var(--secondary-color) !important;
        border-bottom: 1px solid var(--secondary-color);
      }
      .title {
        color: var(--text-color);
        letter-spacing: 0.25px;
        line-height: 20px;
        font-family: "Noto Sans", serif;
        font-size: 14px;
        padding-block: 10px;
      }
      @media (min-width: 700px) {
        .single-info > h3 {
          /* width: 132px; */
          font-family: "Noto Sans", serif;
          flex-shrink: 0;
          font-size: 14px;
          line-height: 26px;
          font-weight: 600;
          color: var(--text-color);
        }
        .single-info p {
          font-family: "Noto Sans", serif;

          /* margin-bottom: 10px; */
          text-align: left;
        }
      }
      @media (max-width: 590px) {
        .main-info .single-info h3,
        .main-info .single-info p {
          font-size: 12px !important;
        }
        .main-info .single-info h3 {
          min-width: 88px !important;
        }
      }
      .bottomInfo-wrapper {
        padding-top: 2.5rem;
        display: flex;
      }
      h3.next-time {
        min-width: fit-content !important;
        line-height: 16px;
        font-size: 10px;
        font-family: "Noto Sans", serif;
        letter-spacing: 0.25px;
        color: var(--text-color);
      }
      p.next-time-detail {
        font-size: 10px;
        color: #545766;
      }
      .headingRow th {
        font-size: 10px;
        line-height: 16px;
        letter-spacing: 0.25px;
        font-family: "Noto Sans", serif;
      }
      td {
        font-size: 10px;
        line-height: 16px;
        letter-spacing: 0.25px;
        font-family: "Noto Sans", serif;
      }
      .remark-heading {
        color: var(--text-color);
        line-height: 16px;
        letter-spacing: 0.25px;
        font-family: "Noto Sans", serif;
        font-weight: 600;
      }
      .remarkRow {
        border-top: 1px solid var(--secondary-color);
        border-bottom: 1px solid var(--secondary-color);
        background-color: rgba(0, 0, 0, 0.05);
      }
      tr:last-child {
        border-bottom: 0.9px solid #9ea2b3;
      }
      .bottomNotesInfo h3 {
        font-family: "Noto Sans", serif;
        color: var(--main-color);
        letter-spacing: 0.25px;
        line-height: 16px;
        font-size: 10px;
        font-weight: 600;
      }
      .bottomNotesInfo p {
        margin-top: 2px;
        font-family: "Noto Sans", serif;
        font-weight: 400;
        color: var(--main-color);
        line-height: 16px;
        font-size: 10px;
        letter-spacing: 0.25px;
      }
      .down-description p {
        font-family: "Noto Sans", serif;
        color: var(--main-color);
      }

      .description-wrapper p {
        color: var(--main-color);
        font-family: "Noto Sans", serif;
      }
      .bottomLeftDiv {
        width: 55%;
      }

      .bottomNotesInfo {
        width: 45%;
        padding-inline: 8px;
      }
    </style>
  </head>
  <body>
    <main class="main-desktop">
      <div class="wrapper">
        <div class="header">
          <h1>Prescription</h1>
        </div>
        <ul class="main-info">
          <li>
            <div class="single-info">
              <h3>MR Number:</h3>
              <p>${precriptionData?.mrNo}</p>
            </div>
          </li>
          <li>
            <div class="single-info">
              <h3>Doctor Name:</h3>
              <p>${precriptionData?.drName}</p>
            </div>
          </li>
          <li>
            <div class="single-info">
              <h3>Patient Name:</h3>
              <p>${precriptionData?.patientName}</p>
            </div>
          </li>
          <li>
            <div class="single-info">
              <h3>Mobile Number:</h3>
              <p>${precriptionData?.cellNumber}</p>
            </div>
          </li>
          <li>
            <div class="single-info">
              <h3>Date:</h3>
              <p>${precriptionData?.date}</p>
            </div>
          </li>
          <li>
            <div class="single-info">
              <h3>Address:</h3>
              <p>${precriptionData?.clinic}</p>
            </div>
          </li>
        </ul>
        <div class="table-wrapper">
          <h3 class="title">Medication</h3>
          <table>
            <thead>
              <thead>
                <tr class="headingRow">
                  <th style="width: 15%">S. No.</th>
                  <th style="width: 40%">Medicine Name</th>
                  <th style="width: 30%">Frequency</th>
                  <th style="width: 15%; text-align: left">Duration</th>
                </tr>
              </thead>
            </thead>
            <tbody>
          
             
            ${medication}
            </tbody>
          </table>
        </div>
        <div class="table-wrapper">
          <h3 class="title">Lab Test</h3>
          <table>
            <thead>
              <tr class="headingRow">
                <th style="width: 15%">S. No.</th>
                <th style="width: 40%">Lab Test</th>
                <th style="width: 45%">Remarks</th>
              </tr>
            </thead>
            <tbody>

            ${labTests}
            
            </tbody>
          </table>
        </div>
        <div class="table-wrapper">
          <h3 class="title">Radiology Test</h3>
          <table>
            <thead>
              <tr class="headingRow">
                <th style="width: 15%">S. No.</th>
                <th style="width: 40%">Radiology Test</th>
                <th style="width: 45%">Remarks</th>
              </tr>
            </thead>
            <tbody>
             ${radioTests}
            </tbody>
          </table>
        </div>

        <div class="bottomInfo-wrapper">
          <div class="bottomLeftDiv">
            <div class="single-info">
              <h3 class="next-time">Follow Ups:</h3>
              <p class="next-time-detail">${precriptionData?.followUps}</p>
            </div>
          </div>
          <div class="bottomNotesInfo">
            <h3>Doctor Notes</h3>
            <p>${precriptionData?.drNote}</p>
          </div>
        </div>
  
        <div class="down-description">
          <p>
            This is a system-generated invoice therefore, signature isn't
            required.
          </p>
          <p class="powered-desc">Powered by Quantum Paradigm Pvt. ltd.</p>
        </div>
      </div>
    </main>
  </body>
</html>`;
};

export default PrescriptionTemplate;
