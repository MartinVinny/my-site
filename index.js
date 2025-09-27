import * as Data from "./data/data.js";
import Autotyper from "./Autotyper.js";

document.addEventListener("alpine:init", () => {
  Alpine.data("portfolio", () => ({
    data: Data,
    active_nav_item: "home",
    autotyperTrace: [],
    writerId: null,
    writeId: null,
    deleteId: null,
    writerCursorChar: "|",
    activeBgIndex: 0,
    init() {
      const autotyper = new Autotyper(
        this.data.head.caps.reduce((accu, cap) => {
          accu.push(cap.label);
          return accu;
        }, []),
        80,
        30,
        this.writerCursorChar,
        this.autotyperTrace
      );
      autotyper.addEventListener("current-word-set", (e) => {
        this.activeBgIndex = e.detail;
        console.log(this.activeBgIndex);
      });
      autotyper.run();
      const options = {
        root: null,
        threshold: 0.1,
      };
      const callback = (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.active_nav_item = entry.target.id;
          }
        });
      };
      const observer = new IntersectionObserver(callback, options);
      const home = document.querySelector("#home");
      const about = document.querySelector("#about");
      const skills = document.querySelector("#skills");
      const resume = document.querySelector("#resume");
      const projects = document.querySelector("#projects");
      observer.observe(home);
      observer.observe(about);
      observer.observe(skills);
      observer.observe(resume);
      observer.observe(projects);
    },
  }));
});
