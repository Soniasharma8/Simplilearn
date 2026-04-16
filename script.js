fetch("navbar.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("navbar").innerHTML = data;
  });

fetch("hero.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("hero").innerHTML = data;
  });