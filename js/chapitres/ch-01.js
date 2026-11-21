/*export function animate() {
  gsap.from("chapitre h2", {
    x: 70,
    opacity: 0,
    yoyo: true,
    duration: 3.5,
    ease: "elastic.out"
  });
}*/


export function animate() {


  // ANIMATION DU PARAGRAPHE - CHAPITRE 1

  const paragraphe1 = document.querySelector("#la-tradition #p1");
  const paragraphe2 = document.querySelector("#la-tradition #p2");
  const paragraphe3 = document.querySelector("#la-tradition #p3");

  const texte = SplitText.create("#p1", {
    type: "lines",
    mask: "lines",
  });


  const animationTexte = gsap.timeline({

    scrollTrigger: {
      trigger: paragraphe1,
      start: "top 50%",
      end: "bottom 35%",
      toggleActions: "play reverse play reverse",
      markers: true
    }

  });
  animationTexte.from(texte.lines, {

    yPercent: 100,
    opacity: 0,
    stagger: 0.2,
    duration: 0.6,
    ease: "sine.out"
  });


  gsap.to(paragraphe1,
    {
      x: -400,
      scrollTrigger: {
        trigger: paragraphe1,
        start: "top 50%",
        end: "bottom 35%",
        toggleActions: "play reverse play reverse",
        markers: true
      },
    }
  );

  gsap.to(".scene4",
    {
      x: 400,
      scrollTrigger: {
        trigger: paragraphe1,
        start: "top 50%",
        end: "bottom 35%",
        toggleActions: "play reverse play reverse",
        markers: true
      },
    }
  );


  gsap.to(paragraphe2,
    {
      x: 400,
      scrollTrigger: {
        trigger: paragraphe2,
        start: "top 50%",
        end: "bottom 35%",
        toggleActions: "play reverse play reverse",
        markers: true
      },
    }
  );

  // Scene 7 remains fixed; its 13 frames animate through CSS only.

  gsap.to(".scene7", {
    x: -400,
    scrollTrigger: {
      trigger: paragraphe2,
      start: "top 50%",
      end: "bottom 35%",
      toggleActions: "play reverse play reverse",
      markers: true
    }
  });

  gsap.to(paragraphe3,
    {
      x: -400,
      scrollTrigger: {
        trigger: paragraphe3,
        start: "top 50%",
        end: "bottom 35%",
        toggleActions: "play reverse play reverse",
        markers: true
      },
    }
  );

  gsap.to(".scene8",
    {
      x: 400,
      scrollTrigger: {
        trigger: paragraphe3,
        start: "top 50%",
        end: "bottom 35%",
        toggleActions: "play reverse play reverse",
        markers: true
      },
    }
  );

}