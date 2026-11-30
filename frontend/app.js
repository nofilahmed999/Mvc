const usersContainer = document.getElementById("users");
const userCount = document.getElementById("userCount");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageNumbers = document.getElementById("pageNumbers");

let currentPage = 1;
let maxPages = 1;
let lastDataKey = "";
const limit = 6; // Jitne users per page chahiyein (150 ki jagah 6 rakho)

// GET ALL USERS
const getAllUsers = async (page = 1, { silent = false } = {}) => {
    try {
        if (!silent) {
            usersContainer.innerHTML = "<p>Loading users...</p>";
        }

        const response = await fetch(
            `http://localhost:5000/api/users?limit=${limit}&page=${page}&sort=1`
        );

        const result = await response.json();

        console.log("API RESPONSE:", result);

        if (!response.ok || !result.status) {
            throw new Error(result.message || "Failed to fetch users");
        }

        const data = result.data;

        let users;
        let totalUsers;
        let totalPages;

        if (Array.isArray(data)) {
            users = data;
            totalUsers = data.length;
            totalPages = Math.max(1, Math.ceil(totalUsers / limit));
            currentPage = Math.min(page, totalPages);
        } else {
            users = data?.users;
            totalUsers = data?.totalUsers ?? users?.length ?? 0;
            totalPages = data?.totalPages ?? Math.max(1, Math.ceil(totalUsers / limit));
            currentPage = data?.currentPage ?? Math.min(page, totalPages);
        }

        if (!Array.isArray(users)) {
            console.error("Users is not an array:", users);
            if (!silent) {
                usersContainer.innerHTML = "<p>Invalid users data received from backend.</p>";
            }
            return;
        }

        // Sirf tab UI refresh hoga jab DB mein users/count/page change hon
        const nextKey = JSON.stringify({
            currentPage,
            totalUsers,
            totalPages,
            ids: users.map((u) => u._id || u.id || u.email),
        });

        if (silent && nextKey === lastDataKey) {
            return;
        }
        lastDataKey = nextKey;

        // RENDER USERS
        usersContainer.innerHTML = users.map((user) => `
            <div class="user-card">
                <div class="user-avatar">
                    ${(user.name?.charAt(0) || "U").toUpperCase()}
                </div>

                <h3>${user.name || "Unknown User"}</h3>
                <p class="user-email">${user.email || "No email"}</p>

                <hr class="user-divider">

                <div class="user-info">
                    <span>Age</span>
                    <strong>${user.age ?? "Not provided"}</strong>
                </div>

                <div class="user-actions">
                    <button class="edit-btn" onclick="showPermissionMessage()">
                        Edit
                    </button>

                    <button class="delete-btn" onclick="showPermissionMessage()">
                        Delete
                    </button>
                </div>
            </div>
        `).join("");

        userCount.textContent = `${totalUsers} Users`;
        renderPagination(totalPages);

    } catch (error) {
        if (!silent) {
            usersContainer.innerHTML = `<p>${error.message}</p>`;
        }
        console.error("GET USERS ERROR:", error);
    }
};

// PERMISSION MESSAGE
const showPermissionMessage = () => {
    alert("Only Nofil can update and delete users.");
};

// PAGINATION
const renderPagination = (totalPages) => {
    maxPages = totalPages;
    pageNumbers.innerHTML = "";

    prevBtn.disabled = currentPage <= 1;
    nextBtn.disabled = currentPage >= totalPages || totalPages === 0;

    for (let i = 1; i <= totalPages; i++) {
        const button = document.createElement("button");

        button.textContent = i;
        button.classList.add("page-btn");

        if (i === currentPage) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            getAllUsers(i);
        });

        pageNumbers.appendChild(button);
    }
};

// PREVIOUS PAGE
prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
        getAllUsers(currentPage - 1);
    }
});

// NEXT PAGE
nextBtn.addEventListener("click", () => {
    if (currentPage < maxPages) {
        getAllUsers(currentPage + 1);
    }
});

// MAKE FUNCTION ACCESSIBLE TO HTML
window.showPermissionMessage = showPermissionMessage;

// INITIAL FETCH
getAllUsers(1);

// DB mein naye users aane par silent sync
setInterval(() => {
    if (!document.hidden) {
        getAllUsers(currentPage, { silent: true });
    }
}, 3000);