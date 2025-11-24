document.addEventListener("scroll", () => {
  const scrollPos = window.scrollY;
  
  // movement factor (adjust these)
  const xMove = scrollPos * -0.25;  // moves left
  const yMove = scrollPos * 0.4;    // moves downward
  const zMove = scrollPos * -0.15;  // meteor goes "into" the screen
document.getElementById("meteor")
  .style.transform = `translate3d(${xMove}px, ${yMove}px, ${zMove}px)`;

  document.getElementById("meteor")
    .style.transform = `translate(${xMove}px, ${yMove}px)`;
});
