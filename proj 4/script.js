// Bar Chart
new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May"],
        datasets: [{
            label: "Sales",
            data: [12, 19, 8, 15, 10],
            backgroundColor: [
                "#4e73df",
                "#1cc88a",
                "#36b9cc",
                "#f6c23e",
                "#e74a3b"
            ]
        }]
    }
});

// Line Chart
new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        datasets: [{
            label: "Visitors",
            data: [50, 60, 45, 70, 65],
            borderColor: "#4e73df",
            fill: false,
            tension: 0.3
        }]
    }
});

// Pie Chart
new Chart(document.getElementById("pieChart"), {
    type: "pie",
    data: {
        labels: ["Chrome", "Firefox", "Edge"],
        datasets: [{
            data: [60, 25, 15],
            backgroundColor: [
                "#1cc88a",
                "#36b9cc",
                "#f6c23e"
            ]
        }]
    }
});
