document.addEventListener("DOMContentLoaded", function () {
  const totalElement = document.querySelector(".total");

  function updateTotal() {
    const allProducts = document.querySelectorAll(".card");
    let total = 0;

    allProducts.forEach(product => {
      const unitPrice = parseInt(product.querySelector(".unit-price").textContent);
      const quantity = parseInt(product.querySelector(".quantity").textContent);
      total += unitPrice * quantity;
    });

    totalElement.textContent = total + " $";
  }

  // Event delegation on the list-products container
  document.querySelector(".list-products").addEventListener("click", function (e) {
    const target = e.target;

    // PLUS button
    if (target.classList.contains("fa-plus-circle")) {
      const quantitySpan = target.parentElement.querySelector(".quantity");
      quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
      updateTotal();
    }

    // MINUS button
    if (target.classList.contains("fa-minus-circle")) {
      const quantitySpan = target.parentElement.querySelector(".quantity");
      let current = parseInt(quantitySpan.textContent);
      if (current > 0) quantitySpan.textContent = current - 1;
      updateTotal();
    }

    // TRASH button
    if (target.classList.contains("fa-trash-alt")) {
      const card = target.closest(".card");
      if (card) card.remove();
      updateTotal();
    }

    // HEART button
    if (target.classList.contains("fa-heart")) {
      target.style.color = target.style.color === "red" ? "black" : "red";
    }
  });
});