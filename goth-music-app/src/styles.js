// goth-music-app/src/styles.js

export const colors = {
  primary: '#483D8B', // DarkSlateBlue (a deep purple)
  accent: '#87CEEB',  // SkyBlue
  background: '#0d0d0d', // Near Black
  text: '#E0E0E0'      // Light Gray for text
};

export const smokeParticlesOptions = {
    background: {
        color: {
            value: colors.background
        }
    },
    particles: {
        number: {
            value: 70,
            density: {
                enable: true,
                value_area: 800
            }
        },
        color: {
            value: "#8A2BE2" // Purple smoke
        },
        shape: {
            type: "circle",
        },
        opacity: {
            value: 0.2,
            random: true,
            anim: {
                enable: true,
                speed: 1,
                opacity_min: 0.1,
                sync: false
            }
        },
        size: {
            value: 50,
            random: true,
            anim: {
                enable: true,
                speed: 5,
                size_min: 20,
                sync: false
            }
        },
        move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out",
            bounce: false,
        }
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: {
                enable: true,
                mode: "repulse"
            },
            onclick: {
                enable: true,
                mode: "push"
            },
            resize: true
        },
        modes: {
            repulse: {
                distance: 100,
                duration: 0.4
            },
            push: {
                particles_nb: 4
            }
        }
    },
    retina_detect: true
};
