import React from "react";

export default function VoteOption({ onVote }) {
  return (
    <button className="vote-btn" onClick={onVote}>
      Votar
    </button>
  );
}