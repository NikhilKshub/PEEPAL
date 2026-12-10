const iframe = document.getElementById("world");
const loadingLine = document.getElementById("loading");
const memoryCard = document.getElementById("memory-card");
const memoryTitle = document.getElementById("memory-title");
const memoryText = document.getElementById("memory-text");
const closeButton = document.getElementById("close-memory");

iframe.addEventListener("load", function() {
    iframe.contentWindow.addEventListener("keydown", function(event) {
        event.stopImmediatePropagation();
    }, true);
});


window.onMemoryClicked = function(id){
    if(typeof id !== "number" || id<1 || id>100){
        return;
    }
    memoryTitle.textContent = "Memory " + id;
    memoryText.textContent = "You clicked memory " + id + ".";
    memoryCard.showModal();
};

window.gameIsReady = function(){
    iframe.classList.add("ready");
    loadingLine.classList.add("hidden");
    const categories = ["Friends","Travel","Learning"];
    iframe.contentWindow.godotReceive(JSON.stringify(categories));
};

closeButton.addEventListener("click", function(){
    memoryCard.close();
});