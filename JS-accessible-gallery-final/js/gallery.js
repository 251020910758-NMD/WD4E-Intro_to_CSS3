"use strict";

// Called by the body onload event. Make every figure keyboard-focusable.
function addTabFocus() {
  console.log("Page loaded: assigning tabindex to the gallery figures.");
  const figures = document.querySelectorAll(".gallery-item");

  for (let i = 0; i < figures.length; i++) {
    figures[i].setAttribute("tabindex", "0");
    console.log("Added tabindex=0 to figure", i + 1);
  }
}

// Runs when the pointer enters a figure or keyboard focus enters it.
function upDate(previewPic) {
  const selectedImage = previewPic.querySelector("img");
  if (!selectedImage) return;

  console.log("upDate event triggered:", selectedImage.alt);
  console.log("Image alt:", selectedImage.alt);
  console.log("Image src:", selectedImage.src);

  const preview = document.getElementById("image");
  preview.textContent = selectedImage.alt;
  preview.style.backgroundImage = 'url("' + selectedImage.src + '")';
  preview.classList.add("has-image");
}

// Runs when the pointer leaves a figure or keyboard focus leaves it.
function unDo() {
  console.log("unDo event triggered: resetting the preview.");
  const preview = document.getElementById("image");
  preview.style.backgroundImage = 'url("")';
  preview.textContent = "Hover over an image below to display here.";
  preview.classList.remove("has-image");
}
