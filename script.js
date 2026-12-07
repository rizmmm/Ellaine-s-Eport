
function previewPhoto(event, number) {

    const file = event.target.files[0];

    if (!file) {
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Pls select a valid image file hehe");
        event.target.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {

        const photo = document.getElementById(`photo-${number}`);
        const placeholder = document.getElementById(`placeholder-${number}`);

       
        photo.src = e.target.result;
        photo.style.display = "block";

     
        placeholder.style.display = "none";

    };

    reader.readAsDataURL(file);

}

