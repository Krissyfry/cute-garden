let data = JSON.parse(localStorage.getItem("data")) || [];

showGarden();
showLog();

function show(page) {
  document.getElementById("capture").style.display = "none";
  document.getElementById("garden").style.display = "none";
  document.getElementById("log").style.display = "none";

  document.getElementById(page).style.display = "block";
}

function save() {
  let file = document.getElementById("file").files[0];
  let title = document.getElementById("title").value;
  let note = document.getElementById("note").value;

  if (!file) {
    alert("upload image first");
    return;
  }

  let reader = new FileReader();

  reader.onload = function (e) {
    let img = new Image();

    img.onload = function () {
      let canvas = document.createElement("canvas");
      let ctx = canvas.getContext("2d");

      let w = 200;
      let h = img.height * (w / img.width);

      canvas.width = w;
      canvas.height = h;

      ctx.drawImage(img, 0, 0, w, h);

      let small = canvas.toDataURL("image/jpeg", 0.5);

      data.push({
        img: small,
        title: title,
        note: note,
        date: new Date().toLocaleDateString()
      });

      localStorage.setItem("data", JSON.stringify(data));

      showGarden();
      showLog();

      alert("saved");
    };

    img.src = e.target.result;
  };

  reader.readAsDataURL(file);
}

function showGarden() {
  let g = document.getElementById("garden");
  g.innerHTML = "";

  for (let i = 0; i < data.length; i++) {
    let d = data[i];

    let div = document.createElement("div");
    div.className = "plant";
    div.style.left = Math.random() * 80 + "%";

    let img = document.createElement("img");
    img.src = d.img;

    let p = document.createElement("p");
    p.innerText = d.title;

    div.appendChild(img);
    div.appendChild(p);
    g.appendChild(div);
  }
}

function showLog() {
  let l = document.getElementById("log");
  l.innerHTML = "";

  for (let i = 0; i < data.length; i++) {
    let d = data[i];

    let box = document.createElement("div");

    box.innerHTML =
      "<img src='" + d.img + "' width='100'><br>" +
      d.title + "<br>" +
      d.date + "<br>" +
      d.note;

    l.appendChild(box);
  }
}