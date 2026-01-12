import React from "react";

type Props = {
  tags: string[];
  selectedTag: string;
  onSelect: (tag: string) => void;
};

export const TagFilter: React.FC<Props> = ({ tags, selectedTag, onSelect }) => (
  <div className="tag-filter">
    <button
      className={selectedTag === "" ? "active" : ""}
      onClick={() => onSelect("")}
    >
      All
    </button>
    {tags.map((tag) => (
      <button
        key={tag}
        className={selectedTag === tag ? "active" : ""}
        onClick={() => onSelect(tag)}
      >
        {tag}
      </button>
    ))}
  </div>
);
