"use client"

import { useState } from "react";
import styles from "./search.module.scss";

type Result = {
  id: number;
  name: string;
  location: string;
  genre: string;
  workfield: string;
};

const Search = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("");
  const [genre, setGenre] = useState("");
  const [workfield, setWorkfield] = useState("");
  const [results, setResults] = useState<Result[]>([]);

  const handleSearch = async () => {
    try {
      // Replace with your API call
      const response = await fetch(
        `/api/search?query=${searchTerm}&location=${location}&genre=${genre}&workfield=${workfield}`
      );
      const data: Result[] = await response.json();
      setResults(data);
    } catch (error) {
      console.error("Error fetching results:", error);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.filters}>
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.searchInput}
        />
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className={styles.dropdown}
        >
          <option value="">Select Location</option>
          <option value="New York">New York</option>
          <option value="London">London</option>
          <option value="Tokyo">Tokyo</option>
        </select>
        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className={styles.dropdown}
        >
          <option value="">Select Genre</option>
          <option value="Fiction">Fiction</option>
          <option value="Non-Fiction">Non-Fiction</option>
          <option value="Biography">Biography</option>
        </select>
        <select
          value={workfield}
          onChange={(e) => setWorkfield(e.target.value)}
          className={styles.dropdown}
        >
          <option value="">Select Workfield</option>
          <option value="Technology">Technology</option>
          <option value="Healthcare">Healthcare</option>
          <option value="Education">Education</option>
        </select>
        <button onClick={handleSearch} className={styles.searchButton}>
          Search
        </button>
      </div>

      <div className={styles.results}>
        {results.map((result) => (
          <div key={result.id} className={styles.resultCard}>
            <h3>{result.name}</h3>
            <p>{result.location}</p>
            <p>{result.genre}</p>
            <p>{result.workfield}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Search;
