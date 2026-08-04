import Particles from "react-tsparticles";

function ParticlesBackground() {
  return (
    <Particles
      id="tsparticles"
      options={{
        fullScreen: {
          enable: true,
          zIndex: -1,
        },

        background: {
          color: {
            value: "#2C1810",
          },
        },

        particles: {

          number: {
            value: 80,
          },

          color: {
            value: "#FFE0B2",
          },

          links: {
            enable: true,
            color: "#B22222",
            distance: 150,
          },

          move: {
            enable: true,
            speed: 2,
          },

          size: {
            value: 3,
          },

          opacity: {
            value: 0.5,
          },
        },
      }}
    />
  );
}

export default ParticlesBackground;