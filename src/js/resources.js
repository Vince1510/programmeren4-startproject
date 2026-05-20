import { ImageSource, Sound, Resource, Loader } from "excalibur";
import { WaterBackground } from "./water-background";

// voeg hier jouw eigen resources toe
const Resources = {
  Fish: new ImageSource("images/fish.png"),
  Shark: new ImageSource("images/shark.png"),
  WaterBackground: new ImageSource("images/water.jpg"),
  Bubble: new ImageSource("images/bubble.png"),
  Mine: new ImageSource("images/mine.png"),
};

const ResourceLoader = new Loader();
for (let res of Object.values(Resources)) {
  ResourceLoader.addResource(res);
}

export { Resources, ResourceLoader };
