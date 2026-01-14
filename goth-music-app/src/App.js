// goth-music-app/src/App.js
import React, { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import styled, { createGlobalStyle } from 'styled-components';
import { colors, smokeParticlesOptions } from './styles';
import Player from './components/Player';
import PlaylistView from './components/PlaylistView';
import SearchBar from './components/SearchBar';

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    padding: 0;
    background-color: ${colors.background};
    color: ${colors.text};
    font-family: 'Cormorant Garamond', serif;
  }
`;

const AppContainer = styled.div`
  text-align: center;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: calc(10px + 2vmin);
  color: white;
  position: relative;
  z-index: 1;
`;

const ParticlesContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
`;

function App() {
  const particlesInit = useCallback(async engine => {
    await loadSlim(engine);
  }, []);

  return (
    <>
      <GlobalStyle />
      <ParticlesContainer>
        <Particles
          id="tsparticles"
          init={particlesInit}
          options={smokeParticlesOptions}
        />
      </ParticlesContainer>
      <AppContainer>
        <h1>Goth Music App</h1>
        <SearchBar />
        <Player />
        <PlaylistView />
      </AppContainer>
    </>
  );
}

export default App;
