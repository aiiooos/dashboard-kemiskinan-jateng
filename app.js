"use strict";

const fmt = new Intl.NumberFormat("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const byId = id => document.getElementById(id);
const green = "#21664e";
const copper = "#cf8b5f";
const grid = "#e3e6db";
const ink = "#223d32";

Chart.defaults.font.family = '"DM Sans", Arial, sans-serif';
Chart.defaults.color = "#50625b";
Chart.defaults.animation = false;
Chart.defaults.responsive = true;
Chart.defaults.maintainAspectRatio = false;
Chart.defaults.plugins.legend.display = false;
Chart.defaults.plugins.tooltip.backgroundColor = "#163e32";
Chart.defaults.plugins.tooltip.padding = 11;

// Nilai tercetak tetap terbaca pada screenshot dan perangkat tanpa mouse.
const angkaPadaGrafik = {
  id: "angkaPadaGrafik",
  afterDatasetsDraw(chart, args, options) {
    const horizontal = chart.config.type === "bar";
    const ctx = chart.ctx;
    ctx.save();
    ctx.fillStyle = ink;
    ctx.font = 'bold 11px "DM Sans", Arial, sans-serif';
    ctx.textBaseline = horizontal ? "middle" : "bottom";
    chart.getDatasetMeta(0).data.forEach((el, i) => {
      const value = chart.data.datasets[0].data[i];
      ctx.textAlign = horizontal || i === 0 ? "left" : "center";
      const label = fmt.format(value) + (options.percent ? "%" : "");
      ctx.fillText(label, el.x + (horizontal ? 6 : 0), el.y - (horizontal ? 0 : 8));
    });
    ctx.restore();
  }
};

function tampilkanTren() {
  const awal = trenProvinsi[0];
  const akhir = trenProvinsi.at(-1);
  const sebelumnya = trenProvinsi.at(-2);
  const puncak = trenProvinsi.reduce((a, b) => a.persen > b.persen ? a : b);
  byId("headline-rate").textContent = fmt.format(akhir.persen);
  byId("headline-change").textContent = "Turun " + fmt.format(sebelumnya.persen - akhir.persen) + " poin persentase dari Maret " + sebelumnya.tahun;
  byId("ringkas-tren").textContent = "Tertinggi pada Maret " + puncak.tahun + " (" + fmt.format(puncak.persen) + "%). Pada Maret " + akhir.tahun + ", angkanya turun " + fmt.format(awal.persen - akhir.persen) + " poin dibanding Maret " + awal.tahun + ".";

  new Chart(byId("tren"), {
    type: "line",
    data: {
      labels: trenProvinsi.map(row => String(row.tahun)),
      datasets: [{
        label: "Penduduk miskin", data: trenProvinsi.map(row => row.persen),
        borderColor: green, backgroundColor: "#e8f1e8", fill: "start", borderWidth: 2.5,
        pointRadius: 4, pointHoverRadius: 6, pointBackgroundColor: green,
        pointBorderColor: "#fffefa", pointBorderWidth: 2, tension: 0
      }]
    },
    plugins: [angkaPadaGrafik],
    options: {
      layout: { padding: { top: 18, right: 25 } },
      interaction: { mode: "index", intersect: false },
      plugins: {
        angkaPadaGrafik: { percent: true },
        tooltip: { callbacks: { title: rows => "Maret " + rows[0].label, label: item => " Penduduk miskin " + fmt.format(item.raw) + "%" } }
      },
      scales: {
        x: { grid: { display: false }, border: { display: false } },
        y: { min: 10, max: 12, ticks: { stepSize: 0.5, callback: n => n.toLocaleString("id-ID") + "%" },
          grid: { color: grid }, border: { display: false } }
      }
    }
  });
}

function tampilkanKomposisi() {
  const colors = [green, copper];
  const total = tempatTinggal2024.reduce((sum, row) => sum + row.ribu, 0);
  const bagian = n => fmt.format(n * 100 / total) + "%";
  byId("total-jiwa").textContent = fmt.format(total);
  const daftar = byId("rincian-pie");
  tempatTinggal2024.forEach((row, i) => {
    const group = document.createElement("div");
    const label = document.createElement("dt");
    const swatch = document.createElement("span");
    swatch.className = "swatch";
    swatch.style.backgroundColor = colors[i];
    label.append(swatch, row.daerah);
    const value = document.createElement("dd");
    value.textContent = bagian(row.ribu);
    group.append(label, value);
    daftar.append(group);
  });

  new Chart(byId("komposisi"), {
    type: "pie",
    data: { labels: tempatTinggal2024.map(row => row.daerah),
      datasets: [{ data: tempatTinggal2024.map(row => row.ribu), backgroundColor: colors, borderWidth: 2, borderColor: "#fffefa" }] },
    options: { plugins: { tooltip: { callbacks: { label: i => " " + fmt.format(i.raw) + " ribu jiwa (" + bagian(i.raw) + ")" } } } }
  });
}

function tampilkanPeringkat() {
  const chart = new Chart(byId("peringkat"), {
    type: "bar",
    data: { labels: [], datasets: [{ data: [], backgroundColor: [], borderRadius: 3, maxBarThickness: 18 }] },
    plugins: [angkaPadaGrafik],
    options: {
      indexAxis: "y",
      layout: { padding: { right: 40 } },
      plugins: { angkaPadaGrafik: { percent: true }, tooltip: { callbacks: {} } },
      scales: {
        y: { grid: { display: false }, border: { display: false }, ticks: { color: ink, autoSkip: false } },
        x: { beginAtZero: true, grid: { color: grid }, border: { display: false }, ticks: { maxTicksLimit: 5 } }
      }
    }
  });

  function ubahIndikator() {
    const key = byId("indikator").value;
    const persen = key === "persen";
    const top = [...wilayah2024].sort((a, b) => b[key] - a[key] || a.wilayah.localeCompare(b.wilayah, "id")).slice(0, 5);
    const satuan = persen ? "%" : " ribu jiwa";
    const labels = top.map(row => row.wilayah.replace(/^Kabupaten /, "Kab. "));
    chart.data.labels = labels;
    chart.data.datasets[0].data = top.map(row => row[key]);
    chart.data.datasets[0].backgroundColor = top.map((_, i) => i === 0 ? green : "#92b4a1");
    chart.options.plugins.angkaPadaGrafik.percent = persen;
    chart.options.plugins.tooltip.callbacks.label = item => " " + fmt.format(item.raw) + satuan;
    chart.options.scales.x.ticks.callback = n => n.toLocaleString("id-ID") + (persen ? "%" : "");
    byId("satuan-bar").textContent = persen ? "Persentase penduduk miskin (%)" : "Jumlah penduduk miskin (ribu jiwa)";
    byId("ringkas-bar").textContent = persen
      ? "Di " + top[0].wilayah + ", " + fmt.format(top[0][key]) + "% penduduk berada di bawah garis kemiskinan."
      : top[0].wilayah + " mencatat jumlah penduduk miskin terbesar, yaitu " + fmt.format(top[0][key]) + " ribu jiwa.";
    chart.update();
  }
  byId("indikator").addEventListener("change", ubahIndikator);
  ubahIndikator();
}

async function mulai() {
  await Promise.all([document.fonts.load('12px "DM Sans"'), document.fonts.load('bold 12px "DM Sans"')]);
  tampilkanTren();
  tampilkanKomposisi();
  tampilkanPeringkat();
}
mulai();
