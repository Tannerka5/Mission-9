import { useState, useMemo } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import SortBar from "./components/SortBar";
import TeamList from "./components/TeamList";
import BackToTop from "./components/BackToTop";
import Footer from "./components/Footer";
import teamsData from "./CollegeBasketballTeams.json";
import type { TeamsData, SortOption } from "./types";
import { getStateName } from "./stateNames";

function App() {
  const { teams } = teamsData as TeamsData;
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("default");

  const filteredAndSortedTeams = useMemo(() => {
    let result = teams;

    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (t) =>
          t.school.toLowerCase().includes(q) ||
          t.name.toLowerCase().includes(q) ||
          t.city.toLowerCase().includes(q) ||
          t.state.toLowerCase().includes(q) ||
          getStateName(t.state).includes(q),
      );
    }

    if (sortBy !== "default") {
      const sortKey = sortBy === "mascot" ? "name" : sortBy;
      result = [...result].sort((a, b) =>
        a[sortKey].localeCompare(b[sortKey]),
      );
    }

    return result;
  }, [teams, query, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <SearchBar
        query={query}
        onQueryChange={setQuery}
        resultCount={filteredAndSortedTeams.length}
        totalCount={teams.length}
      />
      <div className="flex-1">
        <SortBar sortBy={sortBy} onSortChange={setSortBy} />
        <TeamList teams={filteredAndSortedTeams} />
      </div>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
