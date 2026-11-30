import PomnikiArchive from "./PomnikiArchive";
import UlicznikArchive from "./UlicznikArchive";
import Ws44Archive from "./Ws44Archive";

// Rozbudowana dolna część podstron projektów, które miały kiedyś własne strony internetowe.
const SECTIONS = {
  pomnikipoznania: PomnikiArchive,
  ulicznikpoznanski: UlicznikArchive,
  ws44: Ws44Archive,
};



export default function ProjectArchive({ project }) {
  const Section = SECTIONS[project.slug];
  return Section ? <Section /> : null;
}
