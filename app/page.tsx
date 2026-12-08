import Showcase from "./components/showcase/Showcase";
import { properties } from "./data/properties";

export default function Home() {
  return (

   <main>
     <Showcase properties={properties}/>
    </main>

  );
}