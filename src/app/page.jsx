import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Last } from "@/components/Last";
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
          url="https://i.pinimg.com/736x/bd/78/97/bd7897021da1d74f1996b1e40cafd324.jpg"
          text="Why the refusal to accelerate manual precision yields objects that age with…"
          name=" ELENA ROSTOVA"
        />
        <Monographs
          time="CULTURE * 8min"
          title="The Ephemeral Nature of Digital Archives"
          url="https://i.pinimg.com/736x/0a/a0/da/0aa0dae79ac82efbf664cfbe98c09454.jpg"
          text="Examining bit rot, ephemeral storage clouds, and our delicate collective…"
          name=" MARC CHEN"
        />
        <Monographs
          time="VISUALS * 4min"
          title="Typography as Ambient Atmosphere"
          url="https://i.pinimg.com/736x/83/eb/3e/83eb3e8da6fd4a43950ccea04a77a2f4.jpg"
          text="How kerning, ligature weight, and leading construct the subconscious acoustic…"
          name="ARIA LINDQVIST"
        />
        <Monographs
          time="TRAVEL * 7min"
          title="Notes from a Hillside Studio in Kyoto"
          url="https://i.pinimg.com/736x/98/02/f3/9802f39a42bb067b250ed8d1d03111f2.jpg"
          text="Reflections on timber joints, rainfall rhythm on copper gutters, and finding…"
          name="JULIAN VANCE"
        />
      </div>
      <The />
      <Last />
      <Footer />
    </div>
  );
}
