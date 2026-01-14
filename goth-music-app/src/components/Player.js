import React from 'react';
import styled from 'styled-components';

const PlayerWrapper = styled.div`
  padding: 20px;
  border: 1px solid #483D8B;
  border-radius: 10px;
  background-color: rgba(0,0,0,0.5);
  color: #E0E0E0;
  width: 80%;
  max-width: 600px;
  margin: 20px;
`;

const Player = () => {
  return (
    <PlayerWrapper>
      <h3>Now Playing</h3>
      <p>Song Title - Artist</p>
    </PlayerWrapper>
  );
};

export default Player;
