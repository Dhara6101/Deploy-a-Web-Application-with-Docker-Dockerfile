const dockerBtn = document.getElementById("dockerBtn");
const dockerTopics = document.getElementById("dockerTopics");
const topicDesc = document.getElementById("topicDesc");

dockerBtn.addEventListener("click", () => {
    dockerTopics.style.display = dockerTopics.style.display === "none" ? "block" : "none";
});

dockerTopics.querySelectorAll("li").forEach(item => {
    item.addEventListener("click", () => {
        topicDesc.textContent = item.getAttribute("data-desc");
    });
});
