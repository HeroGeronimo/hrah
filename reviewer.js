const SCORE_VALUES = ["-", "0", "0.5", "1", "1.5", "2", "2.5", "3", "3.5", "4", "4.5", "5"];

const keywordPanel = document.getElementById("keyword-panel");
const keywordForm = document.getElementById("keyword-form");
const keywordInput = document.getElementById("keyword-input");
const loginMessage = document.getElementById("login-message");
const reviewerWorkspace = document.getElementById("reviewer-workspace");
const reviewerName = document.getElementById("reviewer-name");
const runningBanner = document.querySelector(".running");
const restaurantSelect = document.querySelector(".rating-form select");
const scoreSelects = document.querySelectorAll(".score-inputs select");
const saveRatingButton = document.querySelector(".save-rating-button");
const ratingMessage = document.getElementById("rating-message");
const restaurantForm = document.querySelector(".restaurant-form");
const restaurantNameInput = restaurantForm.querySelector("input[type='text']");
const restaurantCommentInput = restaurantForm.querySelectorAll("input[type='text']")[1];
const restaurantInactiveInput = document.getElementById("restaurant-inactive");
const restaurantMessage = document.getElementById("restaurant-message");

let activeReviewer = null;
let activeKeyword = "";

function scoreLabel(score) {
    if (score === null || score === undefined || score === "-") return "-";
    const value = String(score);
    return value.endsWith(".5") ? `${value.replace(".5", "")}+` : value;
}

function scoreValue(score) {
    return score === "-" || score === "" ? null : Number(score);
}

function setMessage(message, isError = false) {
    loginMessage.textContent = message;
    loginMessage.style.color = isError ? "#f05363" : "black";
}

function setFormMessage(element, message, isError = false) {
    element.textContent = message;
    element.style.color = isError ? "#f05363" : "black";
}

scoreSelects.forEach((select) => {
    select.innerHTML = SCORE_VALUES
        .map((score) => `<option value="${score}">${scoreLabel(score)}</option>`)
        .join("");
});

function requireSupabase() {
    if (supabaseClient) return true;
    setMessage("Paste your Supabase anon key in supabase-config.js first.", true);
    return false;
}

async function loadRestaurants() {
    const { data, error } = await supabaseClient
        .from("restaurants")
        .select("id, name, comment")
        .order("name");

    if (error) throw error;

    restaurantSelect.innerHTML = data
        .map((restaurant) => `<option value="${restaurant.id}">${restaurant.name}</option>`)
        .join("");

    if (data.length > 0) {
        await loadExistingRating();
    }
}

async function loadExistingRating() {
    if (!activeReviewer || !restaurantSelect.value) return;

    const { data, error } = await supabaseClient
        .from("ratings")
        .select("food, interior, service, price")
        .eq("reviewer_id", activeReviewer.id)
        .eq("restaurant_id", restaurantSelect.value)
        .maybeSingle();

    if (error) throw error;

    const values = data || { food: "-", interior: "-", service: "-", price: "-" };
    scoreSelects.forEach((select) => {
        const value = values[select.name];
        select.value = value === null || value === undefined ? "-" : String(value);
    });
}

async function showReviewer(reviewer) {
    activeReviewer = reviewer;
    keywordPanel.hidden = true;
    reviewerWorkspace.hidden = false;
    reviewerName.textContent = reviewer.name;
    reviewerName.className = reviewer.class_name;
    runningBanner.style.backgroundColor = reviewer.color;
    runningBanner.style.color = "black";
    await loadRestaurants();
}

keywordForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!requireSupabase()) return;

    activeKeyword = keywordInput.value.trim();

    const { data, error } = await supabaseClient.rpc("login_reviewer", {
        p_keyword: activeKeyword,
    });

    if (error || !data || data.length === 0) {
        setMessage("Wrong keyword.", true);
        keywordInput.select();
        return;
    }

    setMessage("");
    keywordInput.value = "";
    await showReviewer(data[0]);
});

restaurantSelect.addEventListener("change", async () => {
    try {
        await loadExistingRating();
    } catch (error) {
        setMessage(error.message, true);
    }
});

saveRatingButton.addEventListener("click", async () => {
    if (!requireSupabase() || !activeReviewer || !restaurantSelect.value) return;

    const payload = {
        p_keyword: activeKeyword,
        p_restaurant_id: restaurantSelect.value,
        p_food: scoreValue(document.querySelector("[name='food']").value),
        p_interior: scoreValue(document.querySelector("[name='interior']").value),
        p_service: scoreValue(document.querySelector("[name='service']").value),
        p_price: scoreValue(document.querySelector("[name='price']").value),
    };

    const { error } = await supabaseClient.rpc("save_rating", payload);

    if (error) {
        setFormMessage(ratingMessage, error.message, true);
        return;
    }

    setFormMessage(ratingMessage, "Scores saved.");
});

restaurantForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!requireSupabase() || !activeReviewer) return;

    const name = restaurantNameInput.value.trim();
    const comment = restaurantCommentInput.value.trim();

    if (!name) {
        setFormMessage(restaurantMessage, "Restaurant name is required.", true);
        return;
    }

    const { error } = await supabaseClient.rpc("add_restaurant", {
        p_keyword: activeKeyword,
        p_name: name,
        p_comment: comment,
        p_is_active: !restaurantInactiveInput.checked,
    });

    if (error) {
        setFormMessage(restaurantMessage, error.message, true);
        return;
    }

    restaurantNameInput.value = "";
    restaurantCommentInput.value = "";
    restaurantInactiveInput.checked = false;
    setFormMessage(restaurantMessage, "Restaurant added.");
    await loadRestaurants();
});
