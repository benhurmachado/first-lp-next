import { About } from "./_components/about";
import { Footer } from "./_components/footer";
import { Hero } from "./_components/hero";
import { Reviews } from "./_components/reviews";
import { Services } from "./_components/services";

export default function Home(){
  return(
    <main>
      <Hero/>
      <About/>
      <Services/>
      <Reviews/>
      <Footer/>
    </main>
  )
}