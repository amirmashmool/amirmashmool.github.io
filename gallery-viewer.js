(function () {
  const modal = document.getElementById("myModal");
  const modalImage = document.getElementById("modalImg");
  const galleryImages = Array.from(
    document.querySelectorAll("#content .folder-list .folder img")
  );
  const originalOpenModal = window.openModal;

  if (!modal || !modalImage || typeof originalOpenModal !== "function" || !galleryImages.length) {
    return;
  }

  let currentImages = [];
  let currentIndex = -1;

  function showImage(index) {
    if (!currentImages.length) return;
    currentIndex = (index + currentImages.length) % currentImages.length;
    const image = currentImages[currentIndex];
    modal.style.display = "block";
    modalImage.src = image.src;
    modalImage.alt = image.alt || "Gallery photo";
  }

  const previousButton = document.createElement("button");
  previousButton.type = "button";
  previousButton.className = "gallery-modal-nav gallery-modal-prev";
  previousButton.setAttribute("aria-label", "Previous photo");
  previousButton.title = "Previous photo";
  previousButton.textContent = "\u2039";

  const nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.className = "gallery-modal-nav gallery-modal-next";
  nextButton.setAttribute("aria-label", "Next photo");
  nextButton.title = "Next photo";
  nextButton.textContent = "\u203a";

  function navigate(event, offset) {
    event.stopPropagation();
    showImage(currentIndex + offset);
  }

  previousButton.addEventListener("click", function (event) {
    navigate(event, -1);
  });
  nextButton.addEventListener("click", function (event) {
    navigate(event, 1);
  });
  modal.append(previousButton, nextButton);

  window.openModal = function (src) {
    const requestedUrl = new URL(src, window.location.href).href;
    const selectedImage = galleryImages.find(function (image) {
      return image.src === requestedUrl;
    });

    if (!selectedImage) {
      originalOpenModal.call(this, src);
      return;
    }

    currentImages = Array.from(
      selectedImage.closest(".folder-list").querySelectorAll(".folder img")
    );
    currentIndex = currentImages.indexOf(selectedImage);
    const canNavigate = currentImages.length > 1;
    previousButton.hidden = !canNavigate;
    nextButton.hidden = !canNavigate;
    modalImage.classList.toggle("gallery-navigable", canNavigate);
    showImage(currentIndex);
  };

  modalImage.addEventListener("click", function (event) {
    event.stopPropagation();
    if (currentImages.length < 2) return;
    const bounds = modalImage.getBoundingClientRect();
    const offset = event.clientX - bounds.left < bounds.width / 2 ? -1 : 1;
    showImage(currentIndex + offset);
  });

  document.addEventListener("keydown", function (event) {
    if (getComputedStyle(modal).display === "none") return;
    if (event.key === "ArrowLeft" && currentImages.length > 1) {
      showImage(currentIndex - 1);
    } else if (event.key === "ArrowRight" && currentImages.length > 1) {
      showImage(currentIndex + 1);
    }
  });
})();
