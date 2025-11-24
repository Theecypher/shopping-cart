// const buttons = [
//   {
//     name: "All Items",
//   },
//   {
//     name: "Men's clothing",
//   },
//   {
//     name: "Women's clothing",
//   },
//   {
//     name: "Electronics",
//   },
//   {
//     name: "Jewelry",
//   },
// ];

const filterBtn = document.querySelector(".filter_btn");
const filterOptions = document.querySelectorAll(".filter-option");
const filterDropDown = document.querySelector(".filterDropDown");


filterBtn?.addEventListener("click", (e) => {
  filterDropDown?.classList.add("show");
});

filterOptions.forEach((item) => {
  item.addEventListener("click", (e) => {
    const input = item.querySelector("input") as HTMLInputElement | null;
    if (!input) return;

    const value = input.value;

    // Update button text
    if (filterBtn) {
      filterBtn.textContent = value;
    }
    filterDropDown?.classList.remove("show");

    // (Optional) mark the radio as checked
    input.checked = true;
  });
});
