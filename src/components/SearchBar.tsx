import React from "react";

type Props = {
  query: string;
  onChange: (q: string) => void;
};

export const SearchBar: React.FC<Props> = ({ query, onChange }) => (
  <input
    className="search-bar"
    type="text"
    placeholder="Search notes..."
    value={query}
    onChange={(e) => onChange(e.target.value)}
  />
);
