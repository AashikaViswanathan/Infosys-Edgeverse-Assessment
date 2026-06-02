const tableData = [
  {
    category: "NRI",
    subCategory: "Address Update",
    fieldName: "Address",
    accessType: "No Access",
    maskingPreview: "XXXX XXXX XXXX _XXXX"
  },
  {
    category: "NRI",
    subCategory: "Address Update",
    fieldName: "Aadhaar Number",
    accessType: "No Access",
    maskingPreview: "XXXX XXXX XXXX"
  },
  {
    category: "NRI",
    subCategory: "Address Update",
    fieldName: "Account Number",
    accessType: "No Access",
    maskingPreview: "XXXX XXXX XXXX XXXX"
  },
  {
    category: "NRI",
    subCategory: "Address Update",
    fieldName: "Related Party",
    accessType: "No Access",
    maskingPreview: "XXXXXXXXXX"
  },
  {
    category: "Corporate",
    subCategory: "Stop Check",
    fieldName: "Name",
    accessType: "No Access",
    maskingPreview: "XXXXX XXXXX XXXXX"
  },
  {
    category: "Corporate",
    subCategory: "Stop Check",
    fieldName: "DOB",
    accessType: "No Access",
    maskingPreview: "XX-XX-XXXX"
  },
  {
    category: "Corporate",
    subCategory: "Stop Check",
    fieldName: "Aadhar Number",
    accessType: "No Access",
    maskingPreview: "XXXX XXXX XXXX"
  },
  {
    category: "Corporate",
    subCategory: "Stop Check",
    fieldName: "Phone Number",
    accessType: "No Access",
    maskingPreview: "XX XXXXX XXXXX"
  }
];

const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const tableSection = document.getElementById("tableSection");
const emptyState = document.getElementById("emptyState");
const tableBody = document.getElementById("accessTableBody");

function renderTable() {
  tableBody.innerHTML = "";

  tableData.forEach((item) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${item.category}</td>
      <td>${item.subCategory}</td>
      <td>${item.fieldName}</td>
      <td>${item.accessType}</td>
      <td>${item.maskingPreview}</td>
      <td>
        <div class="action-icons">
          <button title="View">◎</button>
          <button title="Edit">✎</button>
        </div>
      </td>
    `;

    tableBody.appendChild(row);
  });
}

searchBtn.addEventListener("click", () => {
  renderTable();
  emptyState.classList.add("hidden");
  tableSection.classList.remove("hidden");
});

clearBtn.addEventListener("click", () => {
  tableSection.classList.add("hidden");
  emptyState.classList.remove("hidden");

  document.getElementById("role").value = "";
  document.getElementById("accessType").selectedIndex = 0;
});