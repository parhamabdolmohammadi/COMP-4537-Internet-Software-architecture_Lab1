

localStorage.setItem("number_of_boxes", 0);
let num_boxes = parseInt(localStorage.getItem("number_of_boxes")) || 0;

update_local_storage_time();

const userMessagesArray = [];

function add_box() {
    container = document.getElementsByClassName("container2");

    let userMessages = new UserMessages(container[0]);
    userMessagesArray.push(userMessages);
    let savedData = userMessagesArray.map(um => um.textarea.getText());
    localStorage.setItem("userMessagesArray", JSON.stringify(savedData));
}

function update_local_storage_time() {
   
    let now = new Date();
    let time = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
    });
    
    localStorage.setItem("last_saved_time", time);

    return time;
}



function remove_user_message(box_id) {
    let box = document.getElementById(box_id);
    if (!box) return;

    console.log("removing " + box_id);

    let index = parseInt(box_id.replace("box", "")) - 1;
    userMessagesArray.splice(index, 1);

    box.remove();

    let boxes = document.querySelectorAll(".box");
    boxes.forEach((b, idx) => {
        let id_count = idx + 1;

        b.id = "box" + id_count;

        let textarea = b.querySelector("textarea");
        if (textarea) textarea.id = "textarea" + id_count;

        let remove_button = b.querySelector("button");

        if (remove_button) {
            remove_button.id = "remove-button" + id_count;
            remove_button.onclick = () => remove_user_message("box" + id_count);
        }
    });

   

    num_boxes -= 1;
    localStorage.setItem("number_of_boxes", num_boxes);

    let savedData = userMessagesArray.map(um => um.textarea.getText());
    localStorage.setItem("userMessagesArray", JSON.stringify(savedData));
}


class RemoveButton {
    constructor(box, id = -1) {
        let remove_button = document.createElement("button");
        remove_button.className = "remove-button";
        remove_button.innerHTML = "Remove";
        if (id === -1) {
            remove_button.id = "remove-button" + num_boxes;
        } else {
            return
        }
        
        box.appendChild(remove_button);
        remove_button.onclick = () => remove_user_message(box.id);
    }
}


class Textarea {
    constructor(box, id = -1) {        
        this.textarea = document.createElement("textarea");

        if (id === -1) {
            this.textarea.id = "textarea" + num_boxes;
        } else {
            this.textarea.id = "textarea" + id;
        }
        
        
        box.appendChild(this.textarea);
    }

    setText(text) {
        this.textarea.value = text;
    }

    getText() {
        return this.textarea.value;
    }
}

class UserMessages {
        constructor(container, reader = false, id = -1) {
        let box = document.createElement("div");
        this.box = box;
        box.className = "box";

        if(!reader) {
            num_boxes += 1;
            localStorage.setItem("number_of_boxes", num_boxes);
            this.box.id = "box" + num_boxes;
        }
        container.appendChild(box);
        this.textarea = reader ? new Textarea(box, id) : new Textarea(box);
        this.remove_button = reader ? new RemoveButton(box, id) : new RemoveButton(box);
    }
}


function load_existing_boxes() {
    let div = document.getElementsByClassName("container3");
    div[0].innerHTML = "";
    const MessagesArray = JSON.parse(localStorage.getItem("userMessagesArray")) || [];
    
    MessagesArray.forEach((b, idx) => {
        let um = new UserMessages(div[0], true, idx + 1)
        um.textarea.setText(b);
    });
}

