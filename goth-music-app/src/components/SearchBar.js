import React from 'react';
import styled from 'styled-components';

const SearchBarWrapper = styled.div`
  padding: 10px;
  margin: 20px;
`;

const SearchInput = styled.input`
  width: 80%;
  max-width: 400px;
  padding: 10px;
  border-radius: 20px;
  border: 1px solid #483D8B;
  background-color: #0d0d0d;
  color: #E0E0E0;
  font-family: 'Cormorant Garamond', serif;
  font-size: 16px;

  &::placeholder {
    color: #888;
  }
`;


const SearchBar = () => {
  return (
    <SearchBarWrapper>
      <SearchInput type="text" placeholder="Search for a song..." />
    </SearchBarWrapper>
  );
};

export default SearchBar;
