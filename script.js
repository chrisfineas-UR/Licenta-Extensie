const children = [
  { nume: 'Isac Popa', descriere: 'Ajută-l pe Isac să primească tratamentul necesar.' },
  { nume: 'Ana-Maria Trif ', descriere: 'Maria are nevoie de terapie pentru recuperare.' },
  { nume: 'David Pop', descriere: 'Ajută-l pe David să primească un scaun cu rotile nou.' }
];

function renderList() {
  const container = document.getElementById('childrenList');
  container.innerHTML = '';
  children.forEach((child, index) => {
    const card = document.createElement('div');
    card.className = 'card p-3';
    card.innerHTML = `
      <h4>${child.nume}</h4>
      <p>${child.descriere}</p>
      <div class="d-flex justify-content-end gap-2">
        <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#editModal" onclick="fillEdit(${index})">Editează</button>
      </div>`;
    container.appendChild(card);
  });
}

function addChild() {
  const nume = document.getElementById('addNume').value.trim();
  const descriere = document.getElementById('addDescriere').value.trim();
  if (nume && descriere) {
    children.push({ nume, descriere });
    renderList();
    document.getElementById('addForm').reset();
    bootstrap.Modal.getInstance(document.getElementById('addModal')).hide();
  }
}

function fillEdit(index) {
  const child = children[index];
  document.getElementById('editIndex').value = index;
  document.getElementById('editNume').value = child.nume;
  document.getElementById('editDescriere').value = child.descriere;
}

function saveEdit() {
  const index = parseInt(document.getElementById('editIndex').value);
  const nume = document.getElementById('editNume').value.trim();
  const descriere = document.getElementById('editDescriere').value.trim();
  if (!isNaN(index) && nume && descriere) {
    children[index] = { nume, descriere };
    renderList();
    bootstrap.Modal.getInstance(document.getElementById('editModal')).hide();
  }
}

document.addEventListener('DOMContentLoaded', renderList);
