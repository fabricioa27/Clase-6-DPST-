import React, { useState } from "react";
import VoteOption from "./VoteOption";

export default function VoteList() {
  const [votes, setVotes] = useState({
    "Nayib Bukele": 0,
    "Salvador Sánchez Cerén": 0,
    "Mauricio Funes": 0
  });

  const totalVotes =
    votes["Nayib Bukele"] +
    votes["Salvador Sánchez Cerén"] +
    votes["Mauricio Funes"];

  const handleVote = (option) => {
    setVotes({ ...votes, [option]: votes[option] + 1 });
  };

  const resetVotes = () => {
    setVotes({
      "Nayib Bukele": 0,
      "Salvador Sánchez Cerén": 0,
      "Mauricio Funes": 0
    });
  };

  const porcentajes = {
    "Nayib Bukele":
      totalVotes > 0
        ? ((votes["Nayib Bukele"] / totalVotes) * 100).toFixed(1)
        : 0,
    "Salvador Sánchez Cerén":
      totalVotes > 0
        ? ((votes["Salvador Sánchez Cerén"] / totalVotes) * 100).toFixed(1)
        : 0,
    "Mauricio Funes":
      totalVotes > 0
        ? ((votes["Mauricio Funes"] / totalVotes) * 100).toFixed(1)
        : 0
  };

  return (
    <div className="container">
      <div className="card">
        <h2>🗳️ Votación Presidencial - El Salvador</h2>

        <div className="row">
          <div className="candidate">
            <h3>Nayib Bukele</h3>
            <p>{porcentajes["Nayib Bukele"]}%</p>
            <VoteOption onVote={() => handleVote("Nayib Bukele")} />
          </div>

          <div className="candidate">
            <h3>Sánchez Cerén</h3>
            <p>{porcentajes["Salvador Sánchez Cerén"]}%</p>
            <VoteOption onVote={() => handleVote("Salvador Sánchez Cerén")} />
          </div>

          <div className="candidate">
            <h3>Mauricio Funes</h3>
            <p>{porcentajes["Mauricio Funes"]}%</p>
            <VoteOption onVote={() => handleVote("Mauricio Funes")} />
          </div>
        </div>

        <h4>Total de votantes: {totalVotes}</h4>

        <button className="reset-btn" onClick={resetVotes}>
          Reiniciar votos
        </button>
      </div>
    </div>
  );
}