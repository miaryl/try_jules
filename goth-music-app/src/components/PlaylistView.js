import React from 'react';
import styled from 'styled-components';

const PlaylistViewWrapper = styled.div`
  padding: 20px;
  border: 1px solid #483D8B;
  border-radius: 10px;
  background-color: rgba(0,0,0,0.5);
  color: #E0E0E0;
  width: 80%;
  max-width: 600px;
  margin: 20px;
`;

const PlaylistView = () => {
  return (
    <PlaylistViewWrapper>
      <h3>My Playlist</h3>
      <ul>
        <li>Song 1</li>
        <li>Song 2</li>
        <li>Song 3</li>
      </ul>
    </PlaylistViewWrapper>
  );
};

export default PlaylistView;
