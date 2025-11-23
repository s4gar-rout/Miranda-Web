const scroll = new LocomotiveScroll({
  el: document.querySelector(".main"),
  smooth: true,
  lerp: 0.07,
});
var tl = gsap.timeline();

tl.to(".view-1", {
  y: "100vh",
  scale: 0.5,
  duration: 0,
});
tl.to(".view-1", {
  y: "0vh",
  duration: 1,
  delay: 1,
});
tl.to(".view-1", {
  y: "0vh",
  rotate: 360,
  scale: 1,
  duration: 0.8,
});
