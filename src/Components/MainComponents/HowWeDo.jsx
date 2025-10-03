import Cards from "../SideComponents/Cards";
import TitlesFull from "../SideComponents/TitlesFull";

export default function HowWeDo() {
  return (
    <div className="px-10 md:px-20 xl:px-44 py-20 flex flex-col items-start justify-center gap-14">
      <TitlesFull
        gray="HOW WE DO"
        heading="A journey from design to product."
        para="Starting from the planning of the product our customer wants; design, manufacturing, software, mounting, installation & comissioning are made by us."
      />
      <div className="flex flex-col h-auto w-full md:flex-row gap-10 md:gap-4 justify-start items-start">
        <Cards
          img="./src/Components/assets/product desing.png"
          heading="Product Design"
          para="Toffee sweet roll caramels oat cake lemon drops cupcake sweet roll halvah ice cream."
          link="Read More"
        />
        <Cards
          img="./src/Components/assets/planning.png"
          heading="Planing & Production"
          para="Center we have developped many patents in filling and packaging technology."
          link="Read More"
        />
        <Cards
          img="./src/Components/assets/installation.png"
          heading="Installation & Comisioning"
          para="Marshmallow pastry jelly beans chocolate bar cake pastry powder gummi bears. "
          link="Read More"
        />
      </div>
    </div>
  );
}
