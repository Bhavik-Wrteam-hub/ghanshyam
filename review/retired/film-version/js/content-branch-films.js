/* The settings of the five branch films, as they stood under groupHero in
   site-content.js. The 3D island took their place. */
    /* THE FIRST SCREEN: one film per company. As the page scrolls, each
       company's film fades in and plays while it is in view, one at a time.
       Each company's name, line and summary come from its own entry above.

       PLACEHOLDER FILMS (hence S): made with Gemini until real footage of
       each business exists. Put a new film at generated-images/branches/<file>.mp4
       and run tools/branch-films.sh. See README "The branch films".
         file:  its name in assets/video/branches
         focus: the part of the picture to keep when a screen crops it */
    film: {
      still: "assets/video/hero/group-poster.jpg",      /* shown only if a video and its poster cannot load */
      branches: S([
        { company: "silica", file: "silica", focus: "72% 60%" },
        { company: "kaolin", file: "kaolin", focus: "80% 60%" },
        { company: "minerals", file: "minerals", focus: "68% 55%" },
        { company: "processors", file: "processors", focus: "78% 55%" },
        { company: "farm", file: "farm", focus: "68% 60%" }
      ]),
      scrollCue: "Scroll",
      pauseLabel: "Pause videos",
      playLabel: "Play videos",
      placeholderNote: "Placeholder film"
    }
