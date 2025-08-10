let data = [];

async function fetchData() {
  const res = await fetch('/api/data');
  data = await res.json();
  populateDropdown1();
}

function resetDropdowns(startFrom) {
  const dropdownIds = ['dropdown2', 'dropdown3', 'dropdown4', 'dropdown5'];
  const index = startFrom - 2;
  for (let i = index; i < dropdownIds.length; i++) {
    document.getElementById(dropdownIds[i]).innerHTML = '';
  }
  document.getElementById('manualInput').value = '';
  document.getElementById('columnsData').innerHTML = '';
  document.getElementById('formulaResult').innerHTML = '';
}

function populateDropdown1() {
  const dropdown = document.getElementById('dropdown1');
  dropdown.innerHTML = '<option value="">--Select Boom Length--</option>';
  const unique = [...new Set(data.map(d => d['Boom Length (m)']))].sort((a, b) => a - b);
  unique.forEach(val => {
    dropdown.innerHTML += `<option value="${val}">${val}</option>`;
  });
  dropdown.addEventListener('change', () => {
    resetDropdowns(2);
    populateDropdown2();
  });
}

function populateDropdown2() {
  const boom = document.getElementById('dropdown1').value;
  const dropdown = document.getElementById('dropdown2');
  dropdown.innerHTML = '<option value="">--Select Radius--</option>';
  const filtered = data.filter(d => d['Boom Length (m)'] == boom);
  const unique = [...new Set(filtered.map(d => d['Radius (m)']))].sort((a, b) => a - b);
  unique.forEach(val => {
    dropdown.innerHTML += `<option value="${val}">${val}</option>`;
  });
  dropdown.addEventListener('change', () => {
    resetDropdowns(3);
    populateDropdown3();
  });
}

function populateDropdown3() {
  const boom = document.getElementById('dropdown1').value;
  const radius = document.getElementById('dropdown2').value;
  const dropdown = document.getElementById('dropdown3');
  dropdown.innerHTML = '<option value="">--Select Pitch--</option>';
  const filtered = data.filter(d => d['Boom Length (m)'] == boom && d['Radius (m)'] == radius);
  const unique = [...new Set(filtered.map(d => d['Pitch (deg)']))].sort((a, b) => a - b);
  unique.forEach(val => {
    dropdown.innerHTML += `<option value="${val}">${val}</option>`;
  });
  dropdown.addEventListener('change', () => {
    resetDropdowns(4);
    populateDropdown4();
  });
}

function populateDropdown4() {
  const boom = document.getElementById('dropdown1').value;
  const radius = document.getElementById('dropdown2').value;
  const pitch = document.getElementById('dropdown3').value;
  const dropdown = document.getElementById('dropdown4');
  dropdown.innerHTML = '<option value="">--Select Roll--</option>';
  const filtered = data.filter(d =>
    d['Boom Length (m)'] == boom &&
    d['Radius (m)'] == radius &&
    d['Pitch (deg)'] == pitch
  );
  const unique = [...new Set(filtered.map(d => d['Roll (deg)']))].sort((a, b) => a - b);
  unique.forEach(val => {
    dropdown.innerHTML += `<option value="${val}">${val}</option>`;
  });
  dropdown.addEventListener('change', () => {
    resetDropdowns(5);
    populateDropdown5();
  });
}

function populateDropdown5() {
  const boom = document.getElementById('dropdown1').value;
  const radius = document.getElementById('dropdown2').value;
  const pitch = document.getElementById('dropdown3').value;
  const roll = document.getElementById('dropdown4').value;
  const dropdown = document.getElementById('dropdown5');
  dropdown.innerHTML = '<option value="">--Select Articulation--</option>';
  const filtered = data.filter(d =>
    d['Boom Length (m)'] == boom &&
    d['Radius (m)'] == radius &&
    d['Pitch (deg)'] == pitch &&
    d['Roll (deg)'] == roll
  );
  const unique = [...new Set(filtered.map(d => d['Articulation Angle (deg)']))].sort((a, b) => a - b);
  unique.forEach(val => {
    dropdown.innerHTML += `<option value="${val}">${val}</option>`;
  });
  dropdown.addEventListener('change', checkAllInputs);
  document.getElementById('manualInput').addEventListener('input', checkAllInputs);
}

function checkAllInputs() {
  const values = ['dropdown1', 'dropdown2', 'dropdown3', 'dropdown4', 'dropdown5'].map(id => document.getElementById(id).value);
  const manual = document.getElementById('manualInput').value;
  const allSelected = values.every(val => val !== '');
  const isValidManual = manual !== '' && !isNaN(manual) && Number(manual) > 0;

  if (allSelected && isValidManual) {
    showOutput();
  } else {
    document.getElementById('columnsData').innerHTML = '';
    document.getElementById('formulaResult').innerHTML = '';
  }
}

function showOutput() {
  const boom = +document.getElementById('dropdown1').value;
  const radius = +document.getElementById('dropdown2').value;
  const pitch = +document.getElementById('dropdown3').value;
  const roll = +document.getElementById('dropdown4').value;
  const articulation = +document.getElementById('dropdown5').value;
  const manual = +document.getElementById('manualInput').value;

  const result = data.find(d =>
    d['Boom Length (m)'] === boom &&
    d['Radius (m)'] === radius &&
    d['Pitch (deg)'] === pitch &&
    d['Roll (deg)'] === roll &&
    d['Articulation Angle (deg)'] === articulation
  );

  if (!result) {
    document.getElementById('columnsData').innerHTML = "No matching data found.";
    document.getElementById('formulaResult').innerHTML = "";
    return;
  }

  const minAxle = +result['Min Front Axle Load (kg)'] || 0;
  const val = articulation === -40 || articulation === 40 ? 3380 :
              articulation === -10 || articulation === 10 ? 4531 :
              articulation === 0 ? 4800 : 1;

  const frontAxleLoad = manual + minAxle + ((manual * (radius * 1000)) / val);

  const outputHTML = `
    <strong>Boom Angle:</strong> ${result['Boom Angle (deg)']} deg<br>
    <strong>Rated Capacity:</strong> ${result['Rated Capacity (kg)']} kg<br>
    <strong>Hook Height:</strong> ${result['Max Hook Height (m)']} m<br>
    <strong>Total Height:</strong> ${result['Total Height (m)']} m<br>
  `;

  document.getElementById('columnsData').innerHTML = outputHTML;
  document.getElementById('formulaResult').innerHTML =
    `<strong>Front Axle Load (kg):</strong> ${frontAxleLoad.toFixed(2)}`;
}

function showDiagram() {
  document.getElementById('diagram-section').style.display = 'block';
}

fetchData();
