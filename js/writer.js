setInterval(() => {
    let savedData = userMessagesArray.map(um => um.textarea.getText());
    localStorage.setItem("userMessagesArray", JSON.stringify(savedData));

     update_local_storage_time() 
    document.getElementById("time1").innerText =
        "stored at " + localStorage.getItem("last_saved_time");
}, 2000);
