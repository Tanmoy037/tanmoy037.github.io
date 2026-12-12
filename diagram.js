for (const plate of document.querySelectorAll("[data-cutover-plate]")) {
  const stages = [...plate.querySelectorAll(".cp-steps input")];
  const description = plate.querySelector(".cp-art desc");
  for (const stage of stages) {
    stage.addEventListener("change", () => {
      const caption = plate.querySelector(".cp-caption-" + stage.value);
      if (caption && description) description.textContent = caption.textContent;
    });
    stage.addEventListener("keydown", (event) => {
      if (event.key !== "Home" && event.key !== "End") return;
      event.preventDefault();
      const choice =
        event.key === "Home" ? stages[0] : stages[stages.length - 1];
      choice.focus();
      choice.click();
    });
  }
}
