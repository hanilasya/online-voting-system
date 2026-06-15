function renderTable() {
  const table = document.getElementById("tableData");
  if (!table) return;

  table.innerHTML = "";

  candidates.forEach(c => {
    table.innerHTML += `
      <tr>
        <td>${c.name}</td>
        <td><img src="${c.photo}"></td>
        <td>${c.party}</td>
        <td>${c.symbol}</td>
        <td><button onclick="vote(${c.id})">Vote</button></td>
      </tr>
    `;
  });
}

function renderResults() {
  const results = document.getElementById("resultsData");
  if (!results) return;

  results.innerHTML = "";

  candidates.forEach(c => {
    results.innerHTML += `
      <tr>
        <td>${c.name}</td>
        <td>${c.party}</td>
        <td>${c.votes}</td>
      </tr>
    `;
  });
}

function vote(id) {
  let voted = localStorage.getItem("voted");

  if (voted) {
    alert("You already voted!");
    return;
  }

  candidates = candidates.map(c =>
    c.id === id ? { ...c, votes: c.votes + 1 } : c
  );

  localStorage.setItem("votes", JSON.stringify(candidates));
  localStorage.setItem("voted", true);

  alert("Vote submitted!");
  location.reload();
}

renderTable();
renderResults();
