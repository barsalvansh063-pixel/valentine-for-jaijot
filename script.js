const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const music = document.getElementById("bgMusic");

// move NO button
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 120);
  const y = Math.random() * (window.innerHeight - 60);
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

// YES click
yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="height:100vh;display:flex;align-items:center;justify-content:center;
    background:linear-gradient(135deg,#ff758c,#ff7eb3);
    color:white;text-align:center">
      <h1 style="font-size:3rem">
        Yayyy Jaijot 💕<br/>
        Happy Valentine’s Day 😍
      </h1>
    </div>
  `;
});
