const storageKey = 'a7-registrations';

const form = document.querySelector('#entry-form');
const tableRows = document.querySelector('#table-rows');
const formStatus = document.querySelector('#form-status');
const tableStatus = document.querySelector('#table-status');
const clearButton = document.querySelector('#clear-table');

function readRegistrations() {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function addRow(data) {
  if (!tableRows) {
    return;
  }

  const row = document.createElement('tr');
  const columns = tableRows.closest('table').querySelectorAll('thead th[data-field]');

  columns.forEach(column => {
    const fieldName = column.dataset.field;
    const cell = document.createElement('td');
    cell.textContent = fieldName === 'password' ? '' : (data[fieldName] || '');
    row.appendChild(cell);
  });

  tableRows.appendChild(row);
}

if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const registration = {};

    for (const [key, value] of formData.entries()) {
      registration[key] = value;
    }

    registration.submittedAt = new Date().toISOString();

    const registrations = readRegistrations();
    registrations.push(registration);
    localStorage.setItem(storageKey, JSON.stringify(registrations));

    if (formStatus) {
      formStatus.textContent = 'Details saved successfully.';
    }

    form.reset();
    form.querySelector('input:not([type="hidden"])').focus();
  });
}

if (tableRows) {
  readRegistrations().forEach(registration => addRow(registration));
  if (tableStatus) {
    tableStatus.textContent = readRegistrations().length
      ? 'Saved registrations loaded.'
      : 'No saved registrations.';
  }
}

if (clearButton) {
  clearButton.addEventListener('click', () => {
    localStorage.removeItem(storageKey);
    if (tableRows) {
      tableRows.innerHTML = '';
    }
    if (tableStatus) {
      tableStatus.textContent = 'Saved data cleared.';
    }
  });
}