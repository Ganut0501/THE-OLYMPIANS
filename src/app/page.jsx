import { Header } from "@/components/Header";
import { Monographs } from "@/components/Monographss";
import { Section } from "@/components/Section";
import { The } from "@/components/The";
import { Vheader } from "@/components/Vheader";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-[#FDF9F1]">
      <Header />
      <Vheader />
      <Section />
      <div className="flex gap-4">
        <Monographs
          time="DESIGN * 5min"
          title="On Deliberate Slowness in Modern Craftsmanship"
          url="https://i.pinimg.com/736x/45/ab/be/45abbef945b56be6bbcc1d3fd93b372f.jpg"
          text="Why the refusal to accelerate manual precision yields objects that age with…"
          name=" ELENA ROSTOVA"
        />
        <Monographs
          time="CULTURE * 8min"
          title="The Ephemeral Nature of Digital Archives"
          url="https://i.pinimg.com/736x/45/ab/be/45abbef945b56be6bbcc1d3fd93b372f.jpg"
          text="Examining bit rot, ephemeral storage clouds, and our delicate collective…"
          name=" MARC CHEN"
        />
        <Monographs
          time="VISUALS * 4min"
          title="Typography as Ambient Atmosphere"
          url="https://i.pinimg.com/736x/45/ab/be/45abbef945b56be6bbcc1d3fd93b372f.jpg"
          text="How kerning, ligature weight, and leading construct the subconscious acoustic…"
          name="ARIA LINDQVIST"
        />
        <Monographs
          time="TRAVEL * 7min"
          title="Notes from a Hillside Studio in Kyoto"
          url="https://i.pinimg.com/736x/45/ab/be/45abbef945b56be6bbcc1d3fd93b372f.jpg"
          text="Reflections on timber joints, rainfall rhythm on copper gutters, and finding…"
          name="JULIAN VANCE"
        />
      </div>
      <The />
    </div>
  );
}
