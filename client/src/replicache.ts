import { Replicache } from "replicache";
import { mutators } from "./mutators";

export const rep = new Replicache({
  name: "notes-app",
  mutators,
  pushURL: "http://localhost:3000/api/push",
  pullURL: "http://localhost:3000/api/pull",
});

const eventSource = new EventSource("http://localhost:3000/api/poke");

eventSource.onmessage = () => {
  rep.pull();
};
