import { useState } from "react";
import type { Team } from "../types";
import { espnTeamIds } from "../espnTeamIds";

interface TeamCardProps {
  team: Team;
  index: number;
}

function getLogoUrl(school: string): string | null {
  const espnId = espnTeamIds[school];
  if (!espnId) return null;
  return `https://a.espncdn.com/i/teamlogos/ncaa/500/${espnId}.png`;
}

function TeamCard({ team, index }: TeamCardProps) {
  const logoUrl = getLogoUrl(team.school);
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="card-enter group relative overflow-hidden bg-white rounded-2xl border border-gray-200 hover:border-orange-400 shadow-sm hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 cursor-default"
      style={{ animationDelay: `${Math.min(index * 30, 600)}ms` }}
    >
      <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-gradient-to-r from-orange-400 via-red-500 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 group-hover:border-orange-300 flex items-center justify-center overflow-hidden shrink-0 transition-all duration-300 group-hover:shadow-md">
        {logoUrl && !imgError ? (
          <img
            src={logoUrl}
            alt={`${team.school} logo`}
            className="w-14 h-14 object-contain group-hover:scale-110 transition-transform duration-500"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <span className="text-orange-500 font-black text-base tracking-tight">
            {team.abbrev}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <h2 className="text-base font-bold text-gray-900 leading-tight group-hover:text-orange-600 transition-colors duration-300">
          {team.school}
        </h2>
        <p className="text-orange-500 font-semibold text-sm">{team.name}</p>
        <div className="flex items-center justify-center gap-1.5 text-gray-400 text-xs">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
              clipRule="evenodd"
            />
          </svg>
          <span>
            {team.city}, {team.state}
          </span>
        </div>
      </div>
    </div>
  );
}

export default TeamCard;
