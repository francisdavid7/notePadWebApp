const dialog = document.querySelector("dialog");
const addNoteBtn = document.getElementById("add-btn");
const closeModalBtn = document.querySelector(".close-btn");
const noteContainer = document.querySelector("main");
const noteForm = document.getElementById("noteForm");
const searchEl = document.querySelector("header form input");

let filterMode = false;
let searchMode = false;

let editMode;
let currentNoteId;

function renderNotes(event) {
  const notesData = notesFromStorage();
  let notesToRender;

  noteContainer.innerHTML = "";

  if (searchMode) {
    const searchedText = event.trim();
    notesToRender = notesData.filter(
      (note) =>
        note.title.toLowerCase().includes(searchedText.toLowerCase()) ||
        note.tag.toLowerCase().includes(searchedText.toLowerCase()),
    );
  } else if (filterMode) {
    if (event.target.textContent.toLowerCase().includes("all")) {
      filterMode = false;
      notesToRender = notesFromStorage();
    } else {
      notesToRender = notesData.filter(
        (note) => note.tag === event.target.textContent.toLowerCase(),
      );
    }
  } else {
    filterMode = false;
    notesToRender = notesFromStorage();
  }

  return notesToRender.forEach((note) => {
    noteContainer.innerHTML += `
         <article data-id="${note.id}">
            <div class="note-header">
            <h1>${note.title}</h1>
            </div>

            <div class="note-content">
            <p>
                ${note.noteContent}
            </p>
            </div>

            <div class="tag">
            ${note.tag ? `<span style="background-color: ${note.tag == "work" ? "#f08a8a" : note.tag == "personal" ? "#f6cd7b" : "#b794f4"}; color: ${note.tag == "personal" ? "#000" : "#fff"}">${note.tag}</span>` : ""}
            <p>${note.date} : ${note.time}</p>
            </div>

            <div class="cta">
            <span class="edit">
                <img class="editIcon" src="icons/edit.png" />
            </span>
            <span class="delete">x</span>
            </div>
         </article>
        `;
  });
}

// Handle save note
function saveNote() {
  const title = document.getElementById("titleEl").value.trim();
  const noteContent = document.getElementById("textArea").value.trim();
  const tag = noteForm.radioTag.value;

  if (!title || !noteContent || !tag) {
    alert(
      "You must make no exception. Kindly enter data into all fiels, as they are mandatory to create a note!",
    );
    return;
  }

  if (editMode) {
    let notes = notesFromStorage();

    const updatedNote = notes.map((note) => {
      if (note.id === currentNoteId) {
        return {
          ...note,
          title,
          noteContent,
          tag,
          date: new Date().toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          }),
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
      }
      return note;
    });

    localStorage.setItem("notes", JSON.stringify(updatedNote));

    editMode = false;
    currentEditId = null;

    clearInputs();
    renderNotes();
    hideOrShowModal();
    return;
  }

  // Add new note
  let notes = notesFromStorage();
  notes.unshift({
    id: new Date().getTime(),
    title,
    noteContent,
    tag,
    date: new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }),
    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  });

  localStorage.setItem("notes", JSON.stringify(notes));
  clearInputs();
  renderNotes();
  hideOrShowModal();
}

function editNote(noteId) {
  editMode = true;
  currentNoteId = noteId;

  if (!editMode) return;
  noteForm.querySelector("h2").textContent = "Edit Note";
  noteForm.querySelector("button").textContent = "Update Note";
  let notes = notesFromStorage();
  const noteToEdit = notes.find((note) => note.id === noteId);

  hideOrShowModal();

  document.getElementById("titleEl").value = noteToEdit.title;

  document.getElementById("textArea").value = noteToEdit.noteContent;

  document.querySelectorAll("input[name='radioTag']").forEach((radio) => {
    if (radio.value === noteToEdit.tag) {
      radio.checked = true;
      radio.closest("label")?.classList.add("change");
    }
  });
}

// Handles note delete
function deleteNote(noteId) {
  let newNotes = notesFromStorage();
  newNotes = newNotes.filter((note) => note.id !== Number(noteId));
  localStorage.setItem("notes", JSON.stringify(newNotes));

  renderNotes();
}

// Hide or show modal
function hideOrShowModal() {
  if (dialog.style.display === "flex") {
    dialog.style.display = "none";
  } else {
    dialog.style.display = "flex";
  }
}

// Handle save note
noteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  saveNote();
});

noteContainer.addEventListener("click", (e) => {
  if (
    e.target.classList.contains("edit") ||
    e.target.classList.contains("editIcon")
  ) {
    editMode = true;
    const article = e.target.closest("article");
    const noteId = Number(article.dataset.id);
    editNote(noteId);
  }
});

// handle delete note
noteContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    const article = e.target.closest("article");
    const noteId = article.dataset.id;
    if (
      confirm(
        `Are you sure you want to delete the note with the id: ${noteId}?`,
      )
    ) {
      deleteNote(noteId);
    }
  }
});

noteForm.addEventListener("click", (e) => {
  if (e.target.tagName === "LABEL") {
    document.querySelector(".change")?.classList.remove("change");
    e.target.classList.add("change");
  }
});

// Show modal when add note button is clicked
addNoteBtn.addEventListener("click", (e) => {
  e.preventDefault();
  2;
  hideOrShowModal();
});

// Close modal when the close button is clicked
closeModalBtn.addEventListener("click", () => {
  editMode = false;
  currentNoteId = null;
  clearInputs();
  hideOrShowModal();
});

// Close modal when click on the empty area of the screen
dialog.addEventListener("click", (e) => {
  if (e.target.tagName === "DIALOG") {
    editMode = false;
    currentNoteId = null;
    clearInputs();
    hideOrShowModal();
  }
});

// Show modal when the create note button is clicked when there is no note
document.querySelector(".no-note")?.addEventListener("click", hideOrShowModal);

// render notes from storage when the document loads
window.addEventListener("DOMContentLoaded", () => {
  renderNotes();
});

// handle clearing of inputs when the note is created
function clearInputs() {
  document.getElementById("titleEl").value = "";
  document.getElementById("textArea").value = "";
  document
    .querySelectorAll('input[name="radioTag"]')
    .forEach((radio) => (radio.checked = false));
  document.querySelector(".change")?.classList.remove("change");
}

// function to get the notes from storage
function notesFromStorage() {
  return JSON.parse(localStorage.getItem("notes")) || [];
}

// filtering by tags
const tags = document.querySelectorAll(".tags span");
tags.forEach((tag) => {
  tag.addEventListener("click", (e) => {
    filterMode = true;
    document.querySelector(".change")?.classList.remove("change");
    e.target.classList.add("change");
    renderNotes(e);
  });
});

searchEl.addEventListener("input", (e) => {
  searchMode = true;
  renderNotes(e.target.value);
  console.log(searchMode);
});

searchEl.addEventListener("blur", (e) => {
  searchMode = false;
  console.log(searchMode);
});
