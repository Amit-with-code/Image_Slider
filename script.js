const images = [
    './resource/image1.jpg',
    './resource/image2.jpg',
    './resource/image3.jpg',
    './resource/image4.jpg',
  ];

  let intervalId;
  let currentIndex = 0;

  function changeImage() {
    const imgElement = document.getElementById('carousel-image');
    
    // Fade out
    imgElement.style.opacity = 0;

    setTimeout(() => {
        // Change image source after fade out
        currentIndex = (currentIndex + 1) % images.length;
        imgElement.src = images[currentIndex];

        // Fade in
        imgElement.style.opacity = 1;
        console.log(currentIndex);
    }, 500);  // duration matches the CSS transition time
}

  function startInterval(){
    intervalId = setInterval(changeImage, 5000);
  }

  function changeImageNext() {
    clearInterval(intervalId);  // Stop current interval
    changeImage();             // Change image immediately
    startInterval();           // Restart interval timer
  }

  function changePrev() {
    const imgElement = document.getElementById('carousel-image');

    imgElement.style.opacity = 0;

    setTimeout(() => {
        if (currentIndex === 0) {
            currentIndex = images.length;
        }
        currentIndex = (currentIndex - 1) % images.length;
        imgElement.src = images[currentIndex];

        imgElement.style.opacity = 1;
        console.log(currentIndex);
    }, 500);
}

  function changeImagePrev() {
    clearInterval(intervalId);  // Stop current interval
    changePrev();             // Change image immediately
    startInterval(); 
  }

  // Change image every 3 seconds (3000 milliseconds)
    startInterval();