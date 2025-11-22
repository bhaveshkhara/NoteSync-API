const saveButton = document.querySelector("#btnSave");
const titleInput = document.querySelector("#title");
const descriptionInput = document.querySelector("#description");
const notesContainer = document.querySelector(".notes__container");
const deleteButton = document.querySelector("#btnDelete");

// To clear form after saving the values
function clearForm() {
  titleInput.value = "";
  descriptionInput.value = "";
  deleteButton.classList.add("hidden");
}

function displayNoteInForm(note) {
  titleInput.value = note.title;
  descriptionInput.value = note.description;
  deleteButton.classList.remove("hidden");
  deleteButton.setAttribute("data-id", note.id);
  saveButton.setAttribute("data-id", note.id);
}

// Get note from the API
function getNoteById(id) {
  fetch(`http://localhost:5179/api/notes/${id}`)
    .then((data) => data.json())
    .then((response) => displayNoteInForm(response));
}

function populateForm(id) {
  getNoteById(id);
}

// To add note 
function addNote(title, description) {
  const body = {
    title: title,
    description: description,
    isVisible: true,
  };

  fetch("http://localhost:5179/api/notes", {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      "content-type": "application/json",
    },
  })
    .then((data) => data.json())
    .then((response) => {
      clearForm();
      getAllNotes();
    });
}

// To Display All Notes
function displayNotes(notes) {
  let allNotes = "";

   // Reverse array → newest first
  notes.reverse();

  notes.forEach((note) => {
    const noteElement =
                          `
                            <div class="note" data-id="${note.id}">
                                <h3>${note.title}</h3>
                                <p>${note.description}</p>
                            </div>
                          `;
    allNotes += noteElement;
  });

  notesContainer.innerHTML = allNotes;

  // add event listeners to the note
  document.querySelectorAll(".note").forEach((note) => {

    note.addEventListener("click", function () {
      populateForm(note.dataset.id);
    });

  });
}


// To fetch all notes from the API
function getAllNotes() {
  fetch("http://localhost:5179/api/notes")
    .then((data) => data.json())
    .then((response) => displayNotes(response));
}

getAllNotes(); // To show all notes

function updateNote(id, title, description) {
  const body = {
    title: title,
    description: description,
    isVisible: true,
  };

  fetch(`http://localhost:5179/api/notes/${id}`, {
    method: "PUT", // everything sould be just same as add note just this changes
    body: JSON.stringify(body),
    headers: {
      "content-type": "application/json",
    },
  })
    .then((data) => data.json())
    .then((response) => {
      clearForm();
      getAllNotes();
    });
}

// To save and update note
saveButton.addEventListener("click", function () {
  const id = saveButton.dataset.id;

  if (id) {
    updateNote(id, titleInput.value, descriptionInput.value);
  } else {
    addNote(titleInput.value, descriptionInput.value);
  }

});

// To delete the note
function deleteNote(id) {
  fetch(`http://localhost:5179/api/notes/${id}`, {
    method: "DELETE",
    headers: {
      "content-type": "application/json",
    },
  })
  
    .then((response) => {
      clearForm();
      getAllNotes();
    });
}

deleteButton.addEventListener("click", function () {
  const id = deleteButton.dataset.id;
  deleteNote(id);
});
