import { useState } from "react";

const initialMeals = {
  Monday: {
    breakfast: { name: "Dosa", side: "Chutney", drink: "Coffee" },
    lunch: { name: "Lemon Rice", side: "Pickle", drink: "Buttermilk" },
    dinner: { name: "Chapati", side: "Paneer Curry", drink: "Milk" }
  },

  Tuesday: {
    breakfast: { name: "Idli", side: "Sambar", drink: "Tea" },
    lunch: { name: "Sambar Rice", side: "Papad", drink: "Buttermilk" },
    dinner: { name: "Veg Fried Rice", side: "Manchurian", drink: "Juice" }
  },

  Wednesday: {
    breakfast: { name: "Pongal", side: "Chutney", drink: "Coffee" },
    lunch: { name: "Curd Rice", side: "Pickle", drink: "Buttermilk" },
    dinner: { name: "Roti", side: "Dal", drink: "Milk" }
  },

  Thursday: {
    breakfast: { name: "Upma", side: "Chutney", drink: "Tea" },
    lunch: { name: "Tomato Rice", side: "Fryums", drink: "Juice" },
    dinner: { name: "Poori", side: "Potato Masala", drink: "Milk" }
  },

  Friday: {
    breakfast: { name: "Bread Omelette", side: "Sauce", drink: "Coffee" },
    lunch: { name: "Veg Biryani", side: "Raita", drink: "Buttermilk" },
    dinner: { name: "Chapati", side: "Veg Kurma", drink: "Milk" }
  },

  Saturday: {
    breakfast: { name: "Aloo Paratha", side: "Curd", drink: "Tea" },
    lunch: { name: "Lemon Sevai", side: "Chips", drink: "Juice" },
    dinner: { name: "Idiyappam", side: "Coconut Milk", drink: "Milk" }
  },

  Sunday: {
    breakfast: { name: "Masala Dosa", side: "Chutney", drink: "Coffee" },
    lunch: { name: "Chicken Biryani", side: "Raita", drink: "Juice" },
    dinner: { name: "Chapati", side: "Chicken Curry", drink: "Milk" }
  }
};

export default function App() {
  const [meals, setMeals] = useState(initialMeals);
  const [selectedMeal, setSelectedMeal] = useState(null);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long"
  });
const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  fontSize: "14px"
};

const saveButton = {
  width: "100%",
  padding: "12px",
  background: "linear-gradient(45deg, #fc4a1a, #f7b733)",
  color: "white",
  border: "none",
  borderRadius: "12px",
  fontWeight: "bold",
  cursor: "pointer"
};
  return (
  <div
    style={{
      minHeight: "100vh",
      padding: "40px 20px",
      fontFamily: "Poppins, sans-serif",
      background: "linear-gradient(135deg, #fc4a1a, #f7b733)",
    }}
  >
      <h1 style={{
        color: "white",
        fontSize: "40px",
        marginBottom: "10px"
    }}>
  🍽 Amma Meal Planner
    </h1>
      <h2 style={{ color: "white", marginBottom: "30px" }}>
        Today is {today}
      </h2>
      {Object.keys(meals).map((day) => (
        <div key={day} style={{
                               marginBottom: "30px",
                               backgroundColor: "rgba(255,255,255,0.15)",
                               padding: "20px",
                               borderRadius: "20px",
                               backdropFilter: "blur(10px)",
                               border: "1px solid rgba(255,255,255,0.2)"
                             }}>
          <h3 style={{
                color: "white",
                fontSize: "20px",
                marginBottom: "15px"
            }}>
            {day}
          </h3>
          <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
            {["breakfast", "lunch", "dinner"].map((type) => (
              <div
                key={type}
                onClick={() =>
                  setSelectedMeal({
                   day,
                   type,
                   ...meals[day][type]
                  })
                }
                style={{
                  cursor: "pointer",
                  padding: "20px",
                  background: "linear-gradient(135deg, #ffffff, #ffe0cc)",
                  color: "#222",
                  borderRadius: "18px",
                  flex: 1,
                  textAlign: "center",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                  transition: "0.3s",
                  transform: selectedMeal?.type === type ? "scale(1.05)" : "scale(1)",
                }}
              >
                <strong style={{ fontSize: "14px", opacity: 0.7 }}>
                  {type.toUpperCase()}
                </strong>
                </div>
            ))}
          </div>
        </div>
      ))}

{selectedMeal && (
  <div style={{
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.7)",
    backdropFilter: "blur(8px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  }}>
    <div style={{
      background: "white",
      padding: "25px",
      borderRadius: "20px",
      width: "90%",
      maxWidth: "400px",
      boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
      transform: "scale(1.02)"
    }}>
      <h2>Edit {selectedMeal.day} - {selectedMeal.type}</h2>

      <input
        value={selectedMeal.name}
        onChange={(e) =>
          setSelectedMeal({ ...selectedMeal, name: e.target.value })
        }
        placeholder="Main Meal"
        style={inputStyle}
      />

      <input
        value={selectedMeal.side}
        onChange={(e) =>
          setSelectedMeal({ ...selectedMeal, side: e.target.value })
        }
        placeholder="Side Dish"
        style={inputStyle}
      />

      <input
        value={selectedMeal.drink}
        onChange={(e) =>
          setSelectedMeal({ ...selectedMeal, drink: e.target.value })
        }
        placeholder="Drink"
        style={inputStyle}
      />

      <button
        onClick={() => {
          const updatedMeals = { ...meals };
          updatedMeals[selectedMeal.day][selectedMeal.type] = {
            name: selectedMeal.name,
            side: selectedMeal.side,
            drink: selectedMeal.drink,
            image: selectedMeal.image
          };
          setMeals(updatedMeals);
          setSelectedMeal(null);
        }}
        style={saveButton}
      >
        Save
      </button>
    </div>
  </div>
)}
    </div>
  );
}