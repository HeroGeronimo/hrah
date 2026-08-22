const DECIMAL_PLACES = 1000;

const table = document.getElementById("rating-table");

const ratings = [{
    "placename": "Tashir Pizza",
    "address": "Northern avenue or wherever you want",
    "logoname": "tashir.png",
    "Haml": {
        "food": 2.5,
        "interior": 3,
        "service": 2,
        "price": 5
    },
    "Razm": {
        "food": 3.5,
        "interior": 3,
        "service": 1,
        "price": 5
    },
    "Aram": {
        "food": 5,
        "interior": 3,
        "service": 2,
        "price": 4
    },
    "Hayk": {
        "food": 4,
        "interior": 3,
        "service": 2,
        "price": 4
    },
},
{
    "placename": "Twins Smashburgers",
    "address": "40 Pushkin street",
    "logoname": "twins.png",
    "Haml": {
        "food": 4.5,
        "interior": 4.5,
        "service": 4.5,
        "price": 1.5
    },
    "Razm": {
        "food": 4,
        "interior": 4,
        "service": 5,
        "price": 3
    },
    "Aram": {
        "food": 4.5,
        "interior": 4,
        "service": 5,
        "price": 2
    },
    "Hayk": {
        "food": -1,
        "interior": -1,
        "service": -1,
        "price": -1
    },
},
{
    "placename": "Queen Burger",
    "address": "25 Tigran Mets avenue",
    "logoname": "queen.png",
    "Haml": {
        "food": 4,
        "interior": 5,
        "service": 4,
        "price": 2
    },
    "Razm": {
        "food": 4,
        "interior": 5,
        "service": 4,
        "price": 3
    },
    "Aram": {
        "food": 4.5,
        "interior": 4.5,
        "service": 4,
        "price": 3
    },
    "Hayk": {
        "food": -1,
        "interior": -1,
        "service": -1,
        "price": -1
    }
},
{
    "placename": "Burgery",
    "address": "3/37 Amiryan street",
    "logoname": "Burgery.png",
    "Haml": {
        "food": 5,
        "interior": 4,
        "service": 3,
        "price": 4
    },
    "Razm": {
        "food": 4.5,
        "interior": 4,
        "service": 3,
        "price": 3.5
    },
    "Aram": {
        "food": -1,
        "interior": -1,
        "service": -1,
        "price": -1
    },
    "Hayk": {
        "food": -1,
        "interior": -1,
        "service": -1,
        "price": -1
    }
},
{
    "placename": "Kentucky Fried Chicken",
    "address": "near Pizza Hut or near you",
    "logoname": "kfc.png",
    "Haml": {
        "food": 3.5,
        "interior": 3.5,
        "service": 3.5,
        "price": 4.5
    },
    "Razm": {
        "food": 4.5,
        "interior": 3.5,
        "service": 3,
        "price": 4.5
    },
    "Aram": {
        "food": 4.5,
        "interior": 4,
        "service": 3,
        "price": 4.5
    },
    "Hayk": {
        "food": 2.5,
        "interior": 3,
        "service": 2,
        "price": 4
    }
},
{
    "placename": "Mr. Gyros",
    "address": "not in Athens",
    "logoname": "mrgyros.png",
    "Haml": {
        "food": 3.5,
        "interior": 3,
        "service": 3,
        "price": 4
    },
    "Razm": {
        "food": 3,
        "interior": 2.5,
        "service": 2,
        "price": 4
    },
    "Aram": {
        "food": -1,
        "interior": -1,
        "service": -1,
        "price": -1
    },
    "Hayk": {
        "food": 3,
        "interior": 3,
        "service": 2,
        "price": 4
    }
},
{
    "placename": "Black Angus Burger",
    "address": "Stunning balcony on Northern ave and more",
    "logoname": "blackangus.png",
    "Haml": {
        "food": 4.5,
        "interior": 4.5,
        "service": 4,
        "price": 3
    },
    "Razm": {
        "food": -1,
        "interior": -1,
        "service": -1,
        "price": -1
    },
    "Aram": {
        "food": -1,
        "interior": -1,
        "service": -1,
        "price": -1
    },
    "Hayk": {
        "food": 4.5,
        "interior": 4,
        "service": 2.5,
        "price": 3.5
    }
}];

let overallRatings = [];

for (let i = 0; i < ratings.length; i++) {
    let oHaml = (ratings[i]["Haml"]["food"] + ratings[i]["Haml"]["interior"] + ratings[i]["Haml"]["service"] + ratings[i]["Haml"]["price"]) / 4;
    let oRazm = (ratings[i]["Razm"]["food"] + ratings[i]["Razm"]["interior"] + ratings[i]["Razm"]["service"] + ratings[i]["Razm"]["price"]) / 4;
    let oAram = (ratings[i]["Aram"]["food"] + ratings[i]["Aram"]["interior"] + ratings[i]["Aram"]["service"] + ratings[i]["Aram"]["price"]) / 4;
    let oHayk = (ratings[i]["Hayk"]["food"] + ratings[i]["Hayk"]["interior"] + ratings[i]["Hayk"]["service"] + ratings[i]["Hayk"]["price"]) / 4;

    let cnt = 0;

    if (oHaml != -1) cnt++;
    if (oRazm != -1) cnt++;
    if (oAram != -1) cnt++;
    if (oHayk != -1) cnt++;

    let overall = (oHaml + oRazm + oAram + oHayk + 4 - cnt) / cnt;

    overallRatings.push({
        "overall": overall,
        "Haml": oHaml,
        "Razm": oRazm,
        "Aram": oAram,
        "Hayk": oHayk,
        "index": i
    });
}

function compareOverall(a, b) {
    return b["overall"] - a["overall"];
}

overallRatings.sort(compareOverall);


function ratingToString(rating) {
    if (rating == -1) return "-";
    if ((rating * 10) % 10 == 0) return `${rating}`;
    return `${rating - 0.5}+`;
}

function overallToString(rating) {
    if (rating == -1) return "-";
    return `${Math.round((rating + Number.EPSILON) * DECIMAL_PLACES) / DECIMAL_PLACES}`;
}



for (let i = 0; i < overallRatings.length; i++) {
    table.innerHTML += `
<tr class="table-row">
    <td class="table-num">
        <h1>#${i + 1}</h1>
    </td>
    <td class="table-name">
        <div class="place">
            <div class="placename">
                <h2>${ratings[overallRatings[i]["index"]]["placename"]}</h2>
                <h4>${ratings[overallRatings[i]["index"]]["address"]}</h4>
            </div>
            <div class="placelogo">
                <img src="logos/${ratings[overallRatings[i]["index"]]["logoname"]}" alt="${ratings[overallRatings[i]["index"]]["placename"]}" onerror="this.closest('.place').classList.add('place-no-logo'); this.closest('.placelogo').hidden = true;">
            </div>
        </div>
    </td>
    <td class="table-rating">
        <div class="rating">
            <div class="p-overall Haml">
                <h2>${overallToString(overallRatings[i]["Haml"])}</h2>
            </div>
            <div class="subrating">
                <h4 class="food-r">${ratingToString(ratings[overallRatings[i]["index"]]["Haml"]["food"])}</h4>
                <h4 class="interior-r">${ratingToString(ratings[overallRatings[i]["index"]]["Haml"]["interior"])}</h4>
                <h4 class="service-r">${ratingToString(ratings[overallRatings[i]["index"]]["Haml"]["service"])}</h4>
                <h4 class="price-r">${ratingToString(ratings[overallRatings[i]["index"]]["Haml"]["price"])}</h4>
            </div>
        </div>
    </td>
    <td class="table-rating">
        <div class="rating">
            <div class="p-overall Razm">
                <h2>${overallToString(overallRatings[i]["Razm"])}</h2>
            </div>
            <div class="subrating">
                <h4 class="food-r">${ratingToString(ratings[overallRatings[i]["index"]]["Razm"]["food"])}</h4>
                <h4 class="interior-r">${ratingToString(ratings[overallRatings[i]["index"]]["Razm"]["interior"])}</h4>
                <h4 class="service-r">${ratingToString(ratings[overallRatings[i]["index"]]["Razm"]["service"])}</h4>
                <h4 class="price-r">${ratingToString(ratings[overallRatings[i]["index"]]["Razm"]["price"])}</h4>
            </div>
        </div>
    </td>
    <td class="table-rating">
        <div class="rating">
            <div class="p-overall Aram">
                <h2>${overallToString(overallRatings[i]["Aram"])}</h2>
            </div>
            <div class="subrating">
                <h4 class="food-r">${ratingToString(ratings[overallRatings[i]["index"]]["Aram"]["food"])}</h4>
                <h4 class="interior-r">${ratingToString(ratings[overallRatings[i]["index"]]["Aram"]["interior"])}</h4>
                <h4 class="service-r">${ratingToString(ratings[overallRatings[i]["index"]]["Aram"]["service"])}</h4>
                <h4 class="price-r">${ratingToString(ratings[overallRatings[i]["index"]]["Aram"]["price"])}</h4>
            </div>
        </div>
    </td>
    <td class="table-rating">
        <div class="rating">
            <div class="p-overall Hayk">
                <h2>${overallToString(overallRatings[i]["Hayk"])}</h2>
            </div>
            <div class="subrating">
                <h4 class="food-r">${ratingToString(ratings[overallRatings[i]["index"]]["Hayk"]["food"])}</h4>
                <h4 class="interior-r">${ratingToString(ratings[overallRatings[i]["index"]]["Hayk"]["interior"])}</h4>
                <h4 class="service-r">${ratingToString(ratings[overallRatings[i]["index"]]["Hayk"]["service"])}</h4>
                <h4 class="price-r">${ratingToString(ratings[overallRatings[i]["index"]]["Hayk"]["price"])}</h4>
            </div>
        </div>
    </td>
    <td class="table-overall">
        <div class="place-overall">
            <h1>${Math.round((overallRatings[i]["overall"] + Number.EPSILON) * DECIMAL_PLACES) / DECIMAL_PLACES}</h1>
        </div>
    </td>
</tr>
    
    `;
}

function averageRating(score) {
    if (!score || [score.food, score.interior, score.service, score.price].some((value) => value === null || value === undefined)) {
        return -1;
    }

    return (Number(score.food) + Number(score.interior) + Number(score.service) + Number(score.price)) / 4;
}

function renderSupabaseRatings(restaurants, scores, reviewers) {
    const rows = restaurants.map((restaurant) => {
        const reviewerScores = {};
        let total = 0;
        let count = 0;

        reviewers.forEach((reviewer) => {
            const score = scores.find((item) => item.restaurant_id === restaurant.id && item.reviewer_id === reviewer.id);
            const average = averageRating(score);
            reviewerScores[reviewer.id] = { score, average };

            if (average !== -1) {
                total += average;
                count++;
            }
        });

        return {
            restaurant,
            reviewerScores,
            overall: count === 0 ? -1 : total / count,
        };
    }).sort((a, b) => b.overall - a.overall);

    table.innerHTML = "";

    rows.forEach((row, index) => {
        const reviewerCells = reviewers.map((reviewer) => {
            const entry = row.reviewerScores[reviewer.id];
            const score = entry.score || {};

            return `
    <td class="table-rating">
        <div class="rating">
            <div class="p-overall ${reviewer.class_name}">
                <h2>${overallToString(entry.average)}</h2>
            </div>
            <div class="subrating">
                <h4 class="food-r">${ratingToString(score.food ?? -1)}</h4>
                <h4 class="interior-r">${ratingToString(score.interior ?? -1)}</h4>
                <h4 class="service-r">${ratingToString(score.service ?? -1)}</h4>
                <h4 class="price-r">${ratingToString(score.price ?? -1)}</h4>
            </div>
        </div>
    </td>`;
        }).join("");

        const hasLogo = Boolean(row.restaurant.logo_name);
        const inactiveClass = row.restaurant.is_active === false ? "place-inactive" : "";

        table.innerHTML += `
<tr class="table-row">
    <td class="table-num">
        <h1>#${index + 1}</h1>
    </td>
    <td class="table-name">
        <div class="place ${hasLogo ? "" : "place-no-logo"} ${inactiveClass}">
            <div class="placename">
                <h2>${row.restaurant.name}</h2>
                <h4>${row.restaurant.comment || ""}</h4>
            </div>
            <div class="placelogo">
                ${row.restaurant.logo_name ? `<img src="logos/${row.restaurant.logo_name}" alt="${row.restaurant.name}" onerror="this.closest('.place').classList.add('place-no-logo'); this.closest('.placelogo').hidden = true;">` : ""}
            </div>
        </div>
    </td>
    ${reviewerCells}
    <td class="table-overall">
        <div class="place-overall">
            <h1>${overallToString(row.overall)}</h1>
        </div>
    </td>
</tr>`;
    });
}

async function loadSupabaseLeaderboard() {
    if (!supabaseClient) return;

    const [restaurantsResult, ratingsResult, reviewersResult] = await Promise.all([
        supabaseClient.from("restaurants").select("id, name, comment, logo_name, is_active").order("name"),
        supabaseClient.from("ratings").select("restaurant_id, reviewer_id, food, interior, service, price"),
        supabaseClient.from("reviewer_public").select("id, name, class_name, color").order("name"),
    ]);

    const error = restaurantsResult.error || ratingsResult.error || reviewersResult.error;
    if (error) {
        console.error(error);
        return;
    }

    const reviewerOrder = ["Haml", "Razm", "Aram", "Hayk"];
    const sortedReviewers = reviewersResult.data.sort((a, b) => (
        reviewerOrder.indexOf(a.class_name) - reviewerOrder.indexOf(b.class_name)
    ));

    renderSupabaseRatings(restaurantsResult.data, ratingsResult.data, sortedReviewers);
}

loadSupabaseLeaderboard();
