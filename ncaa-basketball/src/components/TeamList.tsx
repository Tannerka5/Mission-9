import type { Team } from "../types";
import TeamCard from "./TeamCard";

interface TeamListProps {
  teams: Team[];
}

function TeamList({ teams }: TeamListProps) {
  if (teams.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-4 animate-fade-in-up">
        <div className="relative mb-8">
          <div className="text-7xl animate-bounce-ball">🏀</div>
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-12 h-2 bg-gray-200 rounded-full animate-shadow-pulse" />
        </div>
        <p className="text-gray-800 text-xl font-bold mb-1">No teams found!</p>
        <p className="text-gray-400 text-sm max-w-xs text-center">
          We couldn't find any teams matching your search. Try a different
          school, mascot, or location.
        </p>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {teams.map((team, index) => (
          <TeamCard key={team.tid} team={team} index={index} />
        ))}
      </div>
    </section>
  );
}

export default TeamList;
