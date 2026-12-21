export default {
  projects: [
    {
      id: "weathernext2",
      title: "WeatherNext Cyclones",
      subtitle: "Interactive Forecast Visualisation",
      homeCover: {
        src: "/assets/projects/weathernext2-fung-wong.jpg",
        alt: "WeatherNext Cyclones shows Typhoon Fung-wong’s wind speed as a violet ribbon rising above its curved track.",
      },
      innerCover: "/assets/projects/weathernext2-globe.jpg",
      coverVideo: "/assets/projects/weathernext2-fung-wong.mp4",
      coverAlt:
        "Selecting Typhoon Fung-wong on the globe opens a flat map. The camera tilts to reveal wind speed along the track, with layer controls, comparison charts and a timeline.",
      description: `I worked on the 3D visualisation for WeatherNext Cyclones. I built a series of prototypes to explore which views worked best at different scales, from tracing patterns across entire oceans to following a single storm.

I proposed starting with a globe and switching to a flat map when you select a cyclone. One of my prototypes became the basis for the camera movement and timing of that transition.

The camera first looks straight down at the map so you can trace the storm’s path. As the camera tilts, the track rises into a translucent ribbon. The stronger the wind, the taller the ribbon. You can see it rise to a peak as Hurricane Erin crosses the Atlantic, then dip as the storm turns north.`,
      medias: [
        {
          type: "image",
          url: "/assets/projects/weathernext2-cover.jpg",
          alt: "Cyclone Narelle’s observed and forecast wind speeds rise and fall along the northern coast of Australia.",
        },
        {
          type: "image",
          url: "/assets/projects/weathernext2-melissa.jpg",
          alt: "Forecast paths for Hurricane Melissa fan out across the Atlantic beneath the observed and predicted wind speed profiles.",
        },
        {
          type: "image",
          url: "/assets/projects/weathernext2-erin.jpg",
          alt: "Hurricane Erin’s track curves across the Atlantic in a long arc. Forecast paths fan out beneath the wind speed ribbon, flanked by map controls and comparison charts.",
        },
      ],
    },
    {
      id: "ibm-grammy-museum",
      title: "IBM × GRAMMY Museum",
      subtitle: "Music Discovery Interface",
      homeCover: {
        src: "/assets/projects/grammy-cover.jpg",
        alt: "IBM × GRAMMY Museum. A visitor explores the 1950s through coloured rings of artists, songs and genres.",
      },
      innerCover: "/assets/projects/grammy-interface.jpg",
      coverVideo: "/assets/projects/grammy-interface.mp4",
      coverVideoAspectRatio: "32 / 9",
      coverAlt:
        "A winding stream of music labels flows between circular menus on both sides of the screen.",
      description: `I worked on the real-time visuals for Musical Crossroads, a music discovery interface created by FIELD.IO for IBM and the GRAMMY Museum®.

A ribbon of coloured labels winds across the screen, carrying 150 years of music history. Drag a label out of the stream and it becomes the centre of a circle. Related artists, recordings and genres gather around it in concentric arcs.

Pick the 1950s, for example, and you’ll find Bill Haley and Paul Anka along the rings. The ribbon keeps flowing between the circles, so several visitors can explore different parts of the archive at once.`,
      credit: {
        label: "Images and video via FIELD.IO",
        url: "https://field.io/work/ibm-x-grammy-museum-music-discovery-interface",
      },
      medias: [
        {
          type: "image",
          url: "/assets/projects/grammy-stream.jpg",
          aspectRatio: "1640 / 1032",
          alt: "Pastel bands of music labels curve around a prompt to touch and drag a genre.",
        },
        {
          type: "image",
          url: "/assets/projects/grammy-cover.jpg",
          alt: "A hand reaches towards the 1950s at the centre of rings labelled with artists including Bill Haley and Paul Anka.",
        },
        {
          type: "image",
          url: "/assets/projects/grammy-visitors.jpg",
          aspectRatio: "3 / 2",
          alt: "Visitors explore separate circles on either side of the same stream of music.",
        },
      ],
    },
    {
      id: "ibm-observability-solutions",
      title: "IBM Observability Solutions",
      subtitle: "Interactive Data Visualisation",
      cover: "/assets/projects/ibm-cover.jpg",
      innerCover: "/assets/projects/ibm-cover.jpg",
      description: `An immersive, interactive experience built to tell complex stories about IT systems and observability through visuals and gestures. I worked as the developer on this project, helping to turn abstract service simulations into something users could explore and engage with.

Built with WebGL, the experience lets users interact directly with a modular 3D environment—shifting perspectives, discovering data, and revealing layered narratives. It was a deep dive into experimenting with how best to visualise different aspects of system behaviour, making something usually hidden feel tangible, fluid, and even playful.

At its core, the project is about making complexity approachable—giving users the tools to explore, understand, and tell their own stories through interaction.`,
      medias: [
        {
          type: "image",
          url: "/assets/projects/ibm01.jpg",
        },
        {
          type: "image",
          url: "/assets/projects/ibm02.jpg",
        },
        {
          type: "vimeo",
          url: "https://youtu.be/7fiJKrWAsJg",
        },
        {
          type: "vimeo",
          url: "https://youtu.be/_l1FyznFs7I",
        },
      ],
    },
    {
      id: "brain-virtual-theater",
      title: "Brain Virtual Theater",
      subtitle: "Collective Consciousness + Virtual Reality",
      cover: "/assets/projects/bvt-cover.jpg",
      innerCover: "/assets/projects/bvt-cover.jpg",
      description: `Brain Virtual Theater is a multi-sensory virtual installation that blends a circular altar, collective consciousness, virtual reality, and generative art. It explores the idea that our perception of the world is fundamentally shaped by the mental images within our brain—subjective projections interpreted through neural signals. As we enter an era where digital simulations increasingly influence our inner worlds, this work questions whether our brain is decoding the universe, or if it is actively creating it.
      
In this project, I focused on developing GPU-accelerated particle systems within Unity. I designed and implemented real-time visual effects using compute shaders, enabling efficient simulation and rendering of complex particle behaviors. This approach allowed for high-performance, dynamic visual feedback responsive to EEG input and user activity within the VR environment.

This project marked my first experience building an interactive system in Unity and my first time contributing to a multi-user VR experience. I explored various visualization strategies and optimized real-time performance, deepening my understanding of Unity’s rendering pipeline and shader architecture. The integration of neural input into the VR system also broadened my interest in combining biometric data with interactive media, opening up possibilities for future projects at the intersection of art, neuroscience, and technology.`,
      medias: [
        {
          type: "image",
          url: "/assets/projects/bvt-001.jpg",
        },
        {
          type: "image",
          url: "/assets/projects/bvt-002.jpg",
        },
        {
          type: "image",
          url: "/assets/projects/bvt-003.jpg",
        },
        {
          type: "vimeo",
          url: "https://www.youtube.com/watch?v=QV0_ccMzSv4",
        },
      ],
    },
    {
      id: "lanuitlumiere",
      title: "La Nuit Lumière",
      subtitle: "La Nuit Blanche Taipei 2022",
      cover: "/assets/projects/laNuit-Cover.jpg",
      innerCover: "/assets/projects/laNuit-CoverInner.jpg",
      description: `La nuit lumiere is generated by the data of participants accumulated throughout the 12 hours of Nuit Blanche Taipei 2022. The participant flow and the audience credit mission trigger the ratio of RGB color values, which represents “avant grade,” “guarding” and “balance.” 

Everyone’s authentic experience is fantastically transformed into real-time data of the virtual world, which is converged and converted into the lumiere of the night, shining for the belief of all and merging with the sun at 6 am.
    
At the moment of sunrise, step towards the future.
      
6pm-6am. Once every hour, 12 times in total.`,
      medias: [
        {
          type: "image",
          url: "/assets/projects/laNuit-01.jpg",
        },
        {
          type: "image",
          url: "/assets/projects/laNuit-02.jpg",
        },
        {
          type: "image",
          url: "/assets/projects/laNuit-03.jpg",
        },
        {
          type: "vimeo",
          url: "https://vimeo.com/764434760/978e00b006",
        },
      ],
    },
    {
      id: "datafaceprint",
      title: "Data Face Print",
      subtitle: "Barbican Centre - AI: More Than Human",
      cover: "/assets/projects/dfp-Cover.jpg",
      innerCover: "/assets/projects/dfp-CoverInner.jpg",
      description: `Part of the 'AI:More than Human' exhibition 2019 at Barbican

Through a series of questions, making viewers realize how big of a footprint they have left on the internet. The project is built using WebGL combined with face detection. With detection of the looking direction of the face, we could also detect whether the viewer is nodding or shaking their head. And then we invite the views to nod or shake to answer the question. 

Progressing through the questions, if the user has left more footprints on the internet, it makes the face more visible. 
        `,
      medias: [
        {
          type: "image",
          url: "/assets/projects/dfp01.jpg",
        },
        {
          type: "image",
          url: "/assets/projects/dfp02.jpg",
        },
        {
          type: "vimeo",
          url: "https://vimeo.com/387633341",
        },
        {
          type: "image",
          url: "/assets/projects/dfp03.jpg",
        },
      ],
    },
    {
      id: "pulse",
      title: "FC Bayern - Pulse",
      subtitle: "Visualisation of a football game",
      cover: "/assets/projects/pulseCover.jpg",
      innerCover: "/assets/projects/pulseCoverInner.jpg",
      description: `Pulse is a data visualization of a football match using the gathered audio data in a live football match. Enabling viewers to see and hear the excitement of the match scrolling through the timeline and compare with the marked important timestamps. An alternative view is also provided for visualizing the overview of the match.
 
The project is built with a customized WebGL library. Capture the mouse scroll to move the camera through the timeline and using instancing to render the huge amount of cubes.      
      `,
      medias: [
        {
          type: "vimeo",
          url: "https://vimeo.com/768524473",
        },
        {
          type: "image",
          url: "/assets/projects/pulse03.jpg",
        },
        {
          type: "image",
          url: "/assets/projects/pulse02.jpg",
        },
        {
          type: "image",
          url: "/assets/projects/pulse01.jpg",
        },
      ],
    },
    {
      id: "sibos",
      title: "Sibos",
      subtitle: "2018",
      cover: "/assets/projects/sibosCover.jpg",
      innerCover: "/assets/projects/sibosCoverInner.jpg",
      description: `An interactive data visualization project, using the data of the transactions of the Sibos in one day. Each circle represents a transaction, the bigger the circle is, the larger the amount is. There are also 5 interactive data stories that are randomly displayed when viewers get close to the LED wall.

There are different layers of interaction in this project. The first layer is for viewers that's more than a meter away from the LED wall. 2 Kinects are set up to capture the viewer's motion and use it to affect the flow of the circles. The second layer is when the viewer stands next to the LED wall, a randomly selected data story will appear in front of the viewer. The last layer is the touch LED wall that the viewer can go through the different pages of the data story or even to the next data story.
      
The visualization is built using WebGL and a custom library. Processing for capturing motion with kinect, and lastly a node server is set up as the central control transmitting message and events between WebGL and the kinect using websockets and OSC.
      `,
      medias: [
        {
          type: "vimeo",
          url: "https://vimeo.com/534333355",
        },
        {
          type: "image",
          url: "/assets/projects/sibos00.jpg",
        },
        {
          type: "image",
          url: "/assets/projects/sibos01.jpg",
        },
        {
          type: "image",
          url: "/assets/projects/sibos02.jpg",
        },
        {
          type: "image",
          url: "/assets/projects/sibos03.jpg",
        },

        {
          type: "vimeo",
          url: "https://vimeo.com/534357972",
        },
      ],
    },
  ],
  generatives: {
    fireWithin: {
      title: "The Fire Within",
      path: "fireWithin.jpg",
      url: "https://www.fxhash.xyz/generative/20140",
      editions: 256,
    },
    collage: {
      title: "Collage",
      path: "collage.jpg",
      url: "https://www.fxhash.xyz/generative/11805",
      editions: 333,
    },
    sketching: {
      title: "Sketching",
      path: "sketching.jpg",
      url: "https://www.fxhash.xyz/generative/8084",
      editions: 512,
    },
    wondering: {
      title: "Wondering",
      path: "wondering.jpg",
      url: "https://www.fxhash.xyz/generative/4680",
      editions: 256,
    },
    percentage: {
      title: "Project%",
      path: "percentage.jpg",
      url: "https://project.fab.tw/",
    },
    strand: {
      title: "Strand",
      path: "strand.jpg",
      url: "https://www.fxhash.xyz/generative/3266",
      editions: 256,
    },
    labyrinth: {
      title: "Labyrinth",
      path: "labyrinth.jpg",
      url: "https://www.fxhash.xyz/generative/2501",
      editions: 256,
    },
    maze: {
      title: "Maze",
      path: "maze.jpg",
      url: "https://www.fxhash.xyz/generative/1870",
      editions: 128,
    },
    hex: {
      title: "Hex",
      path: "hex.jpg",
      url: "https://www.fxhash.xyz/generative/1762",
      editions: 128,
    },
    rubixCube: {
      title: "Rubik's Cube",
      path: "rubixCube.jpg",
      url: "https://www.fxhash.xyz/generative/1983",
      editions: 256,
    },
    excursion: {
      title: "Excursion",
      path: "excursion.jpg",
      url: "https://www.fxhash.xyz/generative/1205",
      editions: 128,
    },
    threads: {
      title: "Threads",
      path: "threads.jpg",
      url: "https://www.fxhash.xyz/generative/671",
      editions: 512,
    },
    circles: {
      title: "Circles",
      path: "circles.jpg",
      url: "https://www.fxhash.xyz/generative/316",
      editions: 512,
    },
  },
};
