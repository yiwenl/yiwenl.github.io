const createGallery = (folder, extension, images) =>
  images.map(([width, height, alt], index) => {
    const file = String(index + 1).padStart(2, "0");
    return {
      path: `${folder}/${file}.${extension}`,
      thumbnail: `${folder}/thumbs/${file}.webp`,
      width,
      height,
      alt,
    };
  });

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
    gleam: {
      title: "Gleam",
      path: "gleam.webp",
      gallery: createGallery("gleam", "jpg", [
        [
          1638, 2048,
          "Slanted bands of warm light cut through grainy patches of deep teal.",
        ],
        [
          1638, 2048,
          "Fine amber lines form a glowing plane above two intersecting shadows.",
        ],
        [
          1448, 2048,
          "Small triangles of light emerge beneath a broad sweep of gold lines.",
        ],
        [
          1448, 2048,
          "Two pale wedges of diagonal lines are divided by a wide black band.",
        ],
        [
          1448, 2048,
          "Short parallel streaks of gold light scatter across a dark field.",
        ],
        [
          1448, 2048,
          "A grid of striped diamonds dissolves into a bright patch at the lower left.",
        ],
        [
          1448, 2048,
          "Rose and copper light filters through slanting lines above a dark angular shadow.",
        ],
        [
          1448, 2048,
          "A narrow pink beam meets a pool of pale blue light behind fine diagonal stripes.",
        ],
        [
          1448, 2048,
          "Golden diagonal bands cross a field of fine lines in peach and pale green.",
        ],
        [
          1448, 2048,
          "Overlapping planes of pink, yellow and turquoise meet in a bright white wedge.",
        ],
        [
          2048, 1520,
          "A diptych pairs warm copper light with a cooler pattern of blue and magenta stripes.",
        ],
      ]),
    },
    tangle: {
      title: "Tangle",
      path: "tangle.webp",
      gallery: createGallery("tangle", "jpg", [
        [
          1638, 2048,
          "Dark green strands twist into an S shape and cast long shadows on orange.",
        ],
        [
          1448, 2048,
          "Red and silver threads cinch together at the centre of a black field.",
        ],
        [
          1448, 2048,
          "A single thin strand connects two bundles of copper and silver on teal.",
        ],
        [
          1448, 2048,
          "A pale knot of white and yellow threads hangs against deep navy blue.",
        ],
        [
          1448, 2048,
          "A thick arch of copper and charcoal strands casts a shadow on warm brown.",
        ],
        [
          1448, 2048,
          "Pale pink threads form a delicate frame with a tall point against dusty rose.",
        ],
        [
          1448, 2048,
          "Scarlet threads sweep diagonally across a rectangular frame on muted green.",
        ],
      ]),
    },
    peaks: {
      title: "Peaks",
      triptych: [
        { path: "peaks/covers/02.webp", width: 504, height: 896 },
        { path: "peaks/covers/01.webp", width: 504, height: 896 },
        { path: "peaks/covers/03.webp", width: 504, height: 896 },
      ],
      gallery: createGallery("peaks", "jpg", [
        [
          1152, 2048,
          "Bands of ink dots trace a broad mountain, with paler peaks rising behind it.",
        ],
        [
          1152, 2048,
          "A trail of white dots curves between mountains that recede into the distance.",
        ],
        [
          1152, 2048,
          "Three distant peaks overlook a winding stretch of blank paper between dark slopes.",
        ],
        [
          1152, 2048,
          "Overlapping mountains seen from above spill across the edges of a pale grey rectangle.",
        ],
        [
          1152, 2048,
          "A close view of dark ink droplets on a steep slope, with smaller mountains beyond.",
        ],
        [
          1152, 2048,
          "Two rows of pale peaks cross the page diagonally, leaving the lower right open.",
        ],
        [
          1152, 2048,
          "A single mountain stands in open space, its summit shaded with a soft wash of grey.",
        ],
      ]),
    },
    fireWithin: {
      title: "The Fire Within",
      path: "fireWithin.webp",
      editions: 256,
    },
    collage: {
      title: "Collage",
      path: "collage.jpg",
      editions: 333,
    },
    sketching: {
      title: "Sketching",
      path: "sketching.jpg",
      editions: 512,
    },
    wondering: {
      title: "Wondering",
      path: "wondering.jpg",
      editions: 256,
      gallery: createGallery("wondering", "jpg", [
        [
          1024, 1024,
          "Orange and turquoise particles stream out of a square grid in four curling waves.",
        ],
        [
          1024, 1024,
          "A dense spiral of copper and teal marks sits inside a larger circular current.",
        ],
        [
          1024, 1024,
          "Silver particles arc over a small whirlpool on a charcoal background.",
        ],
        [
          1024, 1024,
          "Gold and green streams curl into several vortices against deep red.",
        ],
        [
          1024, 1024,
          "Fine gold and pink spirals ripple across a square of dots on a dark plum background.",
        ],
      ]),
    },
    percentage: {
      title: "Project%",
      path: "percentage.jpg",
    },
    strand: {
      title: "Strand",
      path: "strand.jpg",
      editions: 256,
      gallery: createGallery("strand", "jpg", [
        [
          1874, 2048,
          "Red threads converge in a sharp V, with a single band trailing down to the left.",
        ],
        [
          1874, 2048,
          "Crimson and sand-coloured strands cross in a tight knot on the left.",
        ],
        [
          1874, 2048,
          "Rust and orange threads form an angular weave across a charcoal background.",
        ],
        [
          1874, 2048,
          "Cream and red bands interlock in a row of stepped chevrons.",
        ],
        [
          1874, 2048,
          "Teal threads wrap around a red bundle above a thin red line.",
        ],
        [
          1874, 2048,
          "Dark brown strands cross a flash of gold and narrow into a vertical line.",
        ],
      ]),
    },
    labyrinth: {
      title: "Labyrinth",
      path: "labyrinth.jpg",
      editions: 256,
    },
    maze: {
      title: "Maze",
      path: "maze.jpg",
      editions: 128,
    },
    hex: {
      title: "Hex",
      path: "hex.jpg",
      editions: 128,
    },
    strokes: {
      title: "Strokes",
      path: "strokes.webp",
      gallery: createGallery("strokes", "jpg", [
        [
          1638, 2048,
          "A grid of black brushstrokes on pale paper, threaded with fine red arcs.",
        ],
        [
          1638, 2048,
          "Twelve squares of angular brushwork give way to black and gold rings.",
        ],
        [
          1638, 2048,
          "Broken black strokes and thin gold lines weave between blank squares.",
        ],
        [
          1638, 2048,
          "Wide black and ochre arcs frame a narrow strip of fragmented brushwork.",
        ],
        [
          1638, 2048,
          "Fine red circles cross a charcoal block and a grid of cropped ink marks.",
        ],
        [
          1638, 2048,
          "Black brushstrokes meet at sharp angles around delicate orange curves.",
        ],
        [
          1638, 2048,
          "White strokes branch across black panels above a broad sweep of white and grey.",
        ],
      ]),
    },
    orbits: {
      title: "Orbits",
      path: "orbits.webp",
      gallery: createGallery("orbits", "jpg", [
        [
          1152, 2048,
          "Clusters of pale dots follow white rings around a tilted square on a black field.",
        ],
        [
          1152, 2048,
          "Two large rings overlap a vertical divide between black and ivory.",
        ],
        [
          1152, 2048,
          "A pale diamond sits inside a dark disc beneath a smaller circle of halftone dots.",
        ],
        [
          1152, 2048,
          "Fine arcs sweep across open paper between two clusters of patterned circles.",
        ],
        [
          1152, 2048,
          "Black and white halves meet inside a small ring below a larger cluster of discs.",
        ],
      ]),
    },
    threads: {
      title: "Threads",
      path: "threads.jpg",
      editions: 512,
      gallery: createGallery("threads", "jpg", [
        [
          1080, 1350,
          "Red, teal and orange lines weave around five white openings, with the largest just above the centre.",
        ],
        [
          1080, 1350,
          "Pale yellow threads cross a charcoal field above a band of red at the bottom.",
        ],
        [
          1080, 1350,
          "Navy lines cut across a fine pink mesh between a cluster of white circles.",
        ],
        [
          1080, 1350,
          "Amber and brown threads frame two overlapping white circles near the centre.",
        ],
        [
          1080, 1350,
          "A white circle sits in a web of magenta and slate threads, with smaller openings along the edges.",
        ],
        [
          1080, 1350,
          "Blue-grey threads wrap around a cluster of overlapping circles on the left.",
        ],
        [
          1080, 1350,
          "Teal lines sweep up from the lower left through a pale gold web.",
        ],
        [
          1080, 1350,
          "Five white circles run down the centre as deep blue threads give way to coral and peach.",
        ],
        [
          1080, 1350,
          "Orange and turquoise threads cross between five circles in a vertical line.",
        ],
        [
          1080, 1350,
          "Five white openings shrink towards the bottom as the threads shift from green to scarlet.",
        ],
        [
          1080, 1350,
          "Blue threads grow darker down the page around a column of five white circles.",
        ],
        [
          1080, 1350,
          "Rust and green threads meet in a golden glow around the middle of five white circles.",
        ],
        [
          1080, 1350,
          "Charcoal lines fade into magenta beside five white openings, the lowest cut by the frame.",
        ],
        [
          1080, 1350,
          "Five white circles punctuate a red and gold weave with a dark crossing below the centre.",
        ],
      ]),
    },
    circles: {
      title: "Circles",
      path: "circles.jpg",
      editions: 512,
      gallery: createGallery("circles", "png", [
        [
          1080, 1350,
          "Red and orange brushstrokes spiral down the page, ending in a curl of deep teal.",
        ],
        [
          1080, 1350,
          "Silver and navy circles overlap in a vertical chain of sweeping brushstrokes.",
        ],
        [
          1920, 1080,
          "Black, red and cream circles climb from the lower left to the upper right.",
        ],
        [
          1920, 1080,
          "A wide rust-coloured swirl links smaller green and copper circles across a pale background.",
        ],
        [
          1920, 1080,
          "A navy spiral opens to the right amid a horizontal row of silver and blue arcs.",
        ],
        [
          1920, 1080,
          "Teal and olive spirals overlap on either side of a large pale gold crescent.",
        ],
        [
          1920, 1080,
          "A cream crescent breaks up a chain of black, red and gold brushstrokes.",
        ],
      ]),
    },
  },
};
