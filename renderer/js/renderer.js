const form = document.querySelector('#img-form');
const img = document.querySelector('#img');
const outputPath = document.querySelector('#output-path');
const filename = document.querySelector('#filename');
const heightInput = document.querySelector('#height');
const widthInput = document.querySelector('#width');

//console.log(os.node());

//loading the image
function loadImage(e) {
    const file = e.target.files[0];

    if(!isFileImage(file)) {
        alertError("PLease, Select an Image! :(");
        return;
    }

    //getting the image original dimensions
    const image = new Image();
    image.src = URL.createObjectURL(file);
    image.onload = function () {
        widthInput.value = this.width;
        heightInput.value = this.height;
    }


    //console.log("Success :)");
    // form display asnd file name
    form.style.display = 'block';
    filename.innerText = file.name;
    outputPath.innerText = path.join(os.homedir(), 'imageresizer');
}

//sending image data to main
function sendImage (e) {
    e.preventDefault();

    const width = widthInput.value;
    const height = heightInput.value;
    const imagePath = img.files[0].path;

    if(!img.files[0]) {
        alertError("Kindly, Upload an Image :)");
        return;
    }

    if ( width === '' || height === '') {
        alertError('Kindly, Fill in a Height and Width');
        return;
    }

    // send to main using ipcRenderer
    ipcRenderer.send('image:resize', {
        imagePath,
        width,
        height,
    });
}


//Is the file is image?
function isFileImage (file) {
    const acceptedImagesTypes = ['image/gif', 'image/png', 'image/jpeg'];
    return file && acceptedImagesTypes.includes(file['type']);
}

function alertError (message) {
    Toastify.toast({
        text: message,
        duration: 5000,
        close: false,
        style: {
            background: 'red',
            color: 'white',
            textAlign: 'center'
        }
    })
}

function alertSuccess (message) {
    Toastify.toast({
        text: message,
        duration: 5000,
        close: false,
        style: {
            background: 'green',
            color: 'white',
            textAlign: 'center'
        }
    })
}


img.addEventListener('change', loadImage);
form.addEventListener('submit', sendImage)