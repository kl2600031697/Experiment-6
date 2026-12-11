
// Function to load restaurant details
async function loadRestaurants() {

    const container = document.getElementById("restaurantContainer");
    const count = document.getElementById("count");
    const button = document.getElementById("loadBtn");

    // Show loading message
    container.innerHTML = `
        <div class="message loading">
            Loading restaurants... Please wait!
        </div>
    `;

    button.disabled = true;

    try {

        // Fetch data from JSON file
        const response = await fetch("restaurants.json");

        // Check response status
        if (!response.ok) {
            throw new Error("Unable to fetch restaurant data!");
        }

        // Convert response into JSON
        const restaurants = await response.json();

        // Validate data
        if (!Array.isArray(restaurants)) {
            throw new Error("Invalid restaurant data format!");
        }

        // Clear previous content
        container.innerHTML = "";

        // Display each restaurant
        restaurants.forEach((restaurant) => {

            const card = document.createElement("div");
            card.className = "restaurant-card";

            // Create restaurant details safely
            const icon = document.createElement("div");
            icon.className = "food-icon";
            icon.textContent = "🍽️";

            const name = document.createElement("h3");
            name.textContent = restaurant.name;

            const category = document.createElement("span");
            category.className = "category";
            category.textContent = restaurant.category;

            const location = document.createElement("p");
            location.className = "location";
            location.textContent = "📍 " + restaurant.location;

            // Add elements to card
            card.append(icon, name, category, location);

            // Add card to webpage
            container.appendChild(card);

        });

        // Update restaurant count
        count.textContent = restaurants.length + " Restaurants";

    }

    catch (error) {

        // Handle errors
        console.error("Error:", error);

        container.innerHTML = `
            <div class="message error">
                ⚠️ Failed to load restaurants.
                Please check the JSON file and try again.
            </div>
        `;

        count.textContent = "0 Restaurants";

    }

    finally {

        // Enable button again
        button.disabled = false;

    }

}
