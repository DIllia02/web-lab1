import { useState, useEffect } from "react";
import Section from './Section'

const VARIANT = 9;
const REVIEWS_URL = `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`;

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchReviews() {
      try {
        const response = await fetch(REVIEWS_URL);
        if (!response.ok) {
          throw new Error(`Помилка HTTP! статус: ${response.status}`);
        }
        const data = await response.json();
        setReviews(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchReviews();
  }, []);

  return (
    <Section id="reviews" number = "05" title="Відгуки">
      {loading && <p className = "px-4 py-3 text-fg-3">Завантаження відгуків...</p>}

        {error && <p className = "px-4 py-3 text-fg-3">Помилка: {error}</p>}

        {reviews.map((review) => (
            <article key = {review.id} className = "group rounded-lg px-4 py-3 transition-colors hover:bg-raised">
                <h3 className = "mb-2 font-bold text-fg transition-colors group-hover:text-accent first-letter:uppercase">
                    {review.name}
                </h3>
                <p className = "text-fg-2">
                    {review.body}
                </p>
                <p className="font-mono text-[0.8125rem] text-fg-3 mt-2">
                    {review.email}
                </p>
            </article>
        ))}
    </Section>
  );
}

export default Reviews;

        