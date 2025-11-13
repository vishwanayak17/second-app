import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function Search() {
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState(null); // ⬅️ to hold clicked meal
  const [showModal, setShowModal] = useState(false); // ⬅️ modal visibility
  const query = useQuery().get("query");

  useEffect(() => {
      if (!query) return;
      const fetchResults = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
        );
        const data = await res.json();
        if (data.meals) {
          setResults(data.meals);
        } else {
          setResults([]);
          setError("No meals found!");
        }
      } catch (err) {
        console.error(err);
        setError("Failed to fetch meals.");
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  // 🧩 Get all ingredients dynamically
  const getIngredients = (meal) => {
    let ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push(`${ingredient} - ${measure}`);
      }
    }
    return ingredients;
  };

  return (
    <div className="container mt-4">
      <h2>Search Results for "{query}"</h2>
      {loading && <p>Loading...</p>}
      {error && <p className="text-danger">{error}</p>}

      <div className="row">
        {results.map((meal) => (
          <div key={meal.idMeal} className="col-md-4 mb-4">
            <div className="card h-100">
              <img
                src={meal.strMealThumb}
                className="card-img-top"
                alt={meal.strMeal}
              />
              <div className="card-body">
                <h5 className="card-title">{meal.strMeal}</h5>
                <p className="card-text">Category: {meal.strCategory}</p>
                <p className="card-text">Area: {meal.strArea}</p>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setSelectedMeal(meal);
                    setShowModal(true);
                  }}
                >
                  View Recipe
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!loading && results.length === 0 && !error && (
        <p>No results found.</p>
      )}

      {/* 🍽️ Modal */}
      {selectedMeal && (
        <div
          className={`modal fade ${showModal ? "show d-block" : ""}`}
          tabIndex="-1"
          style={{
            backgroundColor: "rgba(0,0,0,0.5)",
          }}
          onClick={() => setShowModal(false)} // close when clicking outside
        >
          <div
            className="modal-dialog modal-lg"
            onClick={(e) => e.stopPropagation()} // prevent closing on inner click
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{selectedMeal.strMeal}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-5">
                    <img
                      src={selectedMeal.strMealThumb}
                      alt={selectedMeal.strMeal}
                      className="img-fluid rounded"
                    />
                  </div>
                  <div className="col-md-7">
                    <p><strong>Category:</strong> {selectedMeal.strCategory}</p>
                    <p><strong>Area:</strong> {selectedMeal.strArea}</p>

                    <h6>Ingredients:</h6>
                    <ul>
                      {getIngredients(selectedMeal).map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <hr />
                <h6>Instructions:</h6>
                <p style={{ whiteSpace: "pre-line" }}>
                  {selectedMeal.strInstructions}
                </p>

                {selectedMeal.strYoutube && (
                  <div className="mt-3">
                    <h6>Watch Tutorial:</h6>
                    <a
                      href={selectedMeal.strYoutube}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {selectedMeal.strYoutube}
                    </a>
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Search;
