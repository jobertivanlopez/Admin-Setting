document.getElementById('addBtn').onclick = function() {
          const name = document.getElementById('menuName').value.trim();
          const price = document.getElementById('menuPrice').value.trim();
          const category = document.getElementById('menuCategory').value;
          const portion = document.getElementById('menuPortion').value;

          if (!name || !price || category === "Select" || portion === "Select") {
            alert('Please fill out all fields.');
            return;
          }

          const table = document.getElementById('menuTable');
          const noDataRow = document.getElementById('noDataRow');
          if (noDataRow) noDataRow.remove();

          const row = table.insertRow(-1);
          row.insertCell(0).innerText = name;
          row.insertCell(1).innerText = price;
          row.insertCell(2).innerText = category;
          row.insertCell(3).innerText = portion;
          row.insertCell(4).innerHTML =
            `<button class="deleteBtn">Delete</button>
             <button class="editBtn">Edit</button>`;

          // Attach edit event
          row.querySelector('.editBtn').onclick = function() {
            openEditModal(row);
          };

          // Attach delete event
          row.querySelector('.deleteBtn').onclick = function() {
            openDeleteModal(row);
          };

          // Clear inputs
          document.getElementById('menuName').value = '';
          document.getElementById('menuPrice').value = '';
          document.getElementById('menuCategory').selectedIndex = 0;
          document.getElementById('menuPortion').selectedIndex = 0;
        };

// Modal logic
function openEditModal(row) {
  document.getElementById('editModal').style.display = 'block';
  document.getElementById('editName').value = row.cells[0].innerText;
  document.getElementById('editPrice').value = row.cells[1].innerText;
  document.getElementById('editCategory').value = row.cells[2].innerText;
  document.getElementById('editPortion').value = row.cells[3].innerText;

  // Save changes
  document.getElementById('saveEditBtn').onclick = function() {
    row.cells[0].innerText = document.getElementById('editName').value;
    row.cells[1].innerText = document.getElementById('editPrice').value;
    row.cells[2].innerText = document.getElementById('editCategory').value;
    row.cells[3].innerText = document.getElementById('editPortion').value;
    document.getElementById('editModal').style.display = 'none';
  };
}

// Close modal
document.getElementById('closeModal').onclick = function() {
  document.getElementById('editModal').style.display = 'none';
};

// Delete modal logic
let rowToDelete = null;
function openDeleteModal(row) {
  rowToDelete = row;
  document.getElementById('deleteModal').style.display = 'flex';
}

document.getElementById('confirmDeleteBtn').onclick = function() {
  if (rowToDelete) {
    rowToDelete.remove();
    rowToDelete = null;
  }
  document.getElementById('deleteModal').style.display = 'none';
};

document.getElementById('cancelDeleteBtn').onclick = function() {
  document.getElementById('deleteModal').style.display = 'none';
  rowToDelete = null;
};

document.getElementById('closeDeleteModal').onclick = function() {
  document.getElementById('deleteModal').style.display = 'none';
  rowToDelete = null;
};

// Optional: Close modal when clicking outside
window.onclick = function(event) {
  const editModal = document.getElementById('editModal');
  const deleteModal = document.getElementById('deleteModal');
  if (event.target === editModal) {
    editModal.style.display = 'none';
  }
  if (event.target === deleteModal) {
    deleteModal.style.display = 'none';
    rowToDelete = null;
  }
};