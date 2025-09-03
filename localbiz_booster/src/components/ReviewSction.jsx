import React, { useState } from 'react';

const ReviewSection = () => {
  const [reviews, setReviews] = useState([
    {
      name: "Ali Raza",
      comment: "The food was amazing and the service was excellent!",
    },
    {
      name: "Fatima Khan",
      comment: "Highly recommended for home-style meals. Loved it!",
    },
    {
      name: "Zainab Ahmed",
      comment: "Great taste and timely delivery. Will order again!",
    },
  ]);

  const [name, setName] = useState("");
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && comment) {
      setReviews([{ name, comment }, ...reviews]);
      setName("");
      setComment("");
    }
  };

  return (
    <section id="reviews" className="py-12 bg-[#fdf6f0] px-6">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#4b2e2e] mb-4">Customer Reviews</h2>
        <p className="text-[#6b4c3b] text-lg">
          Hear what our happy customers have to say!
        </p>
      </div>

      <form 
        onSubmit={handleSubmit}
        className="mb-12 bg-[#fff2e6] p-6 rounded-xl shadow border border-[#e0cfc1] max-w-2xl mx-auto"
      >
        <h3 className="text-2xl font-semibold text-[#4b2e2e] mb-4">Leave a Review</h3>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded border-[#e0cfc1] bg-white text-[#4b2e2e] focus:outline-none"
        />
        <textarea
          placeholder="Your Feedback"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded border-[#e0cfc1] bg-white text-[#4b2e2e] focus:outline-none"
          rows="4"
        />
        <button
          type="submit"
          className="mt-2 bg-[#a47148] text-white font-medium py-2 px-6 rounded hover:bg-[#814f2b] transition duration-200"
        >
          Submit
        </button>
      </form>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="bg-[#fff2e6] border border-[#e0cfc1] rounded-xl shadow hover:shadow-lg hover:shadow-[rgba(164,113,72,0.2)] transition-shadow duration-300 p-6"
          >
            <h4 className="text-xl font-semibold text-[#4b2e2e] mb-2">{review.name}</h4>
            <p className="text-[#6b4c3b] italic">"{review.comment}"</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReviewSection;
