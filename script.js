const input = document.getElementById("imageUrl");
const addBtn = document.getElementById("addImage");
const deleteBtn = document.getElementById("deleteImage");
const gallery = document.getElementById("gallery");

let selectedImage = null;

// Función para agregar imagen
function agregarImagen() {
    const url = input.value.trim();
    if (!url) return;

    const img = document.createElement("img");
    img.src = url;
    img.classList.add("gallery-img");

    img.addEventListener("click", () => {
        if (selectedImage) {
            selectedImage.classList.remove("selected");
        }
        selectedImage = img;
        img.classList.add("selected");
    });

    gallery.appendChild(img);
    input.value = "";
}

// Botón Agregar
addBtn.addEventListener("click", agregarImagen);

// ENTER para agregar
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        agregarImagen();
    }
});

// Botón Eliminar
deleteBtn.addEventListener("click", () => {
    if (!selectedImage) return;
    selectedImage.remove();
    selectedImage = null;
});

// SUPR (Delete) para eliminar
document.addEventListener("keydown", (e) => {
    if (e.key === "Delete" && selectedImage) {
        selectedImage.remove();
        selectedImage = null;
    }
});
