setInterval(() => {
    load_existing_boxes();

    document.getElementById("time2").innerText =
        'khare mastio gaiidam';
    document.getElementById("time2").innerText =
        "updated at " + localStorage.getItem("last_saved_time");
}, 2000);

