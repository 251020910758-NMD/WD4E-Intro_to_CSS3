"use strict";

// The image element passes itself to this function via onmouseover/onfocus.
function upDate(previewPic) {
  console.log("upDate triggered for:", previewPic);
  console.log("alt:", previewPic.alt);
  console.log("src:", previewPic.src);

  const preview = document.getElementById("image");
  preview.textContent = previewPic.alt;
  preview.style.backgroundImage = 'url("' + previewPic.src + '")';
  preview.classList.add("has-image");
}

// Restore the original text and the original empty background image.
function unDo() {
  console.log("unDo triggered");
  const preview = document.getElementById("image");
  preview.style.backgroundImage = 'url("")';
  preview.textContent = "Hover over an image below to display here.";
  preview.classList.remove("has-image");
}
