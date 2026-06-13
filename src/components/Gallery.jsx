import { useState } from "react";
import designs from "../data/designs";
import DesignCard from "./DesignCard";
import FullscreenModal from "./FullscreenModal";

export default function Gallery() {
  const [selectedDesign, setSelectedDesign] = useState(null);

  return (
    <>
      <section className="px-4 md:px-10 pb-20">
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-8">
          {designs.map((design) => (
            <DesignCard
              key={design.id}
              design={design}
              onClick={setSelectedDesign}
            />
          ))}
        </div>
      </section>

      <FullscreenModal
  design={selectedDesign}
  designs={designs}
  onClose={() => setSelectedDesign(null)}
  setSelectedDesign={setSelectedDesign}
/>
    </>
  );
}