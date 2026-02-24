
// Dashboard count elements
const totalEl = document.getElementById("total");
const interviewCountEl = document.getElementById("interview-count"); 
const rejectedCountEl = document.getElementById("rejected-count"); 

// Tab sections
const allSection = document.getElementById("all-card");

// Job cards
let cards = document.querySelectorAll(".card");

// Status count
let interviewCount = 0;
let rejectedCount = 0;

// Update dashboard
function updateDashboard() {
    totalEl.innerText = cards.length;
    interviewCountEl.innerText = interviewCount;
    rejectedCountEl.innerText = rejectedCount;
}

// Show No Job Message
function showEmptyMessage(section) {
    if (section.children.length === 0) {
        section.innerHTML = `
            <div class="text-center py-20 w-full">
                <p class="text-xl font-bold">No Jobs Available</p>
                <p class="text-gray-500 text-sm">There is no job data in this tab</p>
            </div>
        `;
    }
}

// Card delete function
function handleDelete(card, status) {

    card.remove();

    if (status === "interview") interviewCount--;
    if (status === "rejected") rejectedCount--;

    cards = document.querySelectorAll(".card");
    updateDashboard();
}

// Status toggle buttons inside card
function setupCardEvents() {

    document.querySelectorAll(".card").forEach(card => {

        const approveBtn = card.querySelector(".border-green-500");
        const rejectBtn = card.querySelector(".border-red-500");

        card.dataset.status = "none";

        // Interview button
        approveBtn.addEventListener("click", () => {

            let prevStatus = card.dataset.status;

            if (prevStatus === "interview") return;

            if (prevStatus === "rejected") rejectedCount--;

            card.dataset.status = "interview";

            const statusText = card.querySelector(".not-applied");

statusText.innerText = "INTERVIEW";
statusText.classList.remove("bg-gray-300");
statusText.classList.add("bg-green-200", "text-green-700");
            interviewCount++;

            updateDashboard();
        });

        // Rejected button
        rejectBtn.addEventListener("click", () => {

            let prevStatus = card.dataset.status;

            if (prevStatus === "rejected") return;

            if (prevStatus === "interview") interviewCount--;

            card.dataset.status = "rejected";
            const statusText = card.querySelector(".not-applied");

statusText.innerText = "REJECTED";
statusText.classList.remove("bg-gray-300");
statusText.classList.add("bg-red-200", "text-red-700");
            rejectedCount++;

            updateDashboard();
        });

        // Delete button
        card.querySelector(".bg-red-200").addEventListener("click", () => {
            handleDelete(card, card.dataset.status);
        });
    });
}

// Tab filter
function toggleStyle(tab) {

    const buttons = {
        "all-btn": document.getElementById("all-btn"),
        "interview-btn": document.getElementById("interview-btn"),
        "rejected-btn": document.getElementById("rejected-btn")
    };

    Object.values(buttons).forEach(btn => {
        btn.classList.remove("bg-blue-500", "text-white");
        btn.classList.add("bg-slate-300");
    });

    buttons[tab].classList.remove("bg-slate-300");
    buttons[tab].classList.add("bg-blue-500", "text-white");

    cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        let status = card.dataset.status || "none";

        if (tab === "all-btn") {
            card.style.display = "flex";
        }
        else if (tab === "interview-btn") {
            card.style.display = status === "interview" ? "flex" : "none";
        }
        else if (tab === "rejected-btn") {
            card.style.display = status === "rejected" ? "flex" : "none";
        }
    });

    const section = allSection;

    setTimeout(() => {
        showEmptyMessage(section);
    }, 100);
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    cards = document.querySelectorAll(".card");
    setupCardEvents();
    updateDashboard();
});


