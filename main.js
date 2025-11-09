
// Populate Bootstrap table from JSON
document.addEventListener("DOMContentLoaded", () => {
  const singers = [
    { name: "Chandler Moore", dob: "March 21, 1995", bestSong: "Your Love ft. Moses Bliss" },
    { name: "Tasha Cobbs", dob: "July 7, 1981", bestSong: "Gracefully Broken" },
    { name: "Phil Wickham", dob: "April 5, 1984", bestSong: "What An Awesome God" },
    { name: "CeCe Winans", dob: "October 8, 1964", bestSong: "Goodness Of God" }
  ];
  const tbody = document.getElementById("singers-body");
  singers.forEach(s => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${s.name}</td><td>${s.dob}</td><td>${s.bestSong}</td>`;
    tbody.appendChild(tr);
  });
});
