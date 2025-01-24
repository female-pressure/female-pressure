import React, { ChangeEvent } from "react";
import Image from "next/image"; // Import Next.js Image component
import styles from "./SearchInput.module.scss";
import searchIcon from "../../../../public/symbols/searchIcon.svg"

type SearchInputProps = {
  placeholder?: string;
  value: string; // Controlled value
  onChange: (value: string) => void; // Callback to update parent state
};

const SearchInput: React.FC<SearchInputProps> = ({
  placeholder = "Search...",
  value,
  onChange,
}) => {
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value); // Update parent state
  };

  return (
    <div className={styles.searchInputContainer}>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        className={styles.searchInput}
        onChange={handleInputChange}
      />
      <div className={styles.iconContainer}>
        <Image src={searchIcon} alt="Search Icon" width={20} height={20} />
      </div>
    </div>
  );
};

export default SearchInput;
