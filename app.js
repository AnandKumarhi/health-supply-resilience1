const supplies = [
  {name:"Paracetamol", stock:420, daily:35},
  {name:"ORS Packets", stock:180, daily:22},
  {name:"Surgical Masks", stock:900, daily:70},
  {name:"Gloves", stock:250, daily:45},
  {name:"IV Fluids", stock:95, daily:18}
];

function render() {
  const body = document.getElementById("inventory");
  body.innerHTML = "";
  let low = 0, critical = 0;

  supplies.forEach(item => {
    const days = Math.floor(item.stock / item.daily);
    let status = "Healthy", cls = "ok";
    if (days <= 3) { status = "Critical"; cls = "danger"; critical++; low++; }
    else if (days <= 7) { status = "Low Stock"; cls = "warning"; low++; }

    body.innerHTML += `<tr>
      <td>${item.name}</td>
      <td>${item.stock}</td>
      <td>${item.daily}</td>
      <td>${days}</td>
      <td class="status ${cls}">${status}</td>
    </tr>`;
  });

  document.getElementById("total").textContent = supplies.length;
  document.getElementById("low").textContent = low;
  document.getElementById("critical").textContent = critical;

  const alerts = document.getElementById("alerts");
  const risky = supplies.filter(x => Math.floor(x.stock / x.daily) <= 7);
  alerts.innerHTML = risky.length
    ? risky.map(x => {
        const days = Math.floor(x.stock / x.daily);
        return `<div class="alert"><b>${x.name}</b>: approximately ${days} day(s) of supply left. Consider restocking.</div>`;
      }).join("")
    : `<div class="alert safe">No immediate stock-risk alerts.</div>`;
}

document.getElementById("simulate").addEventListener("click", () => {
  supplies.forEach(x => {
    x.stock = Math.max(0, x.stock - x.daily);
  });
  render();
});

render();
