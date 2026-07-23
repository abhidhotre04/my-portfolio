import Navbar from "@/components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "@/components/Skills"; 
import Eduction from "@/components/Education"; 
import Projects from "@/components/Project";
import Certificates from "../components/Certificates";
import Contact from "../components/Contact";
import Experience from "../components/Experience";
import Achievements from "../components/Achievements";
import Resume from "../components/Resume";
import Github from "../components/Github";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollTop";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Eduction />
      <Projects />
      <Certificates />
      <Experience />
      <Achievements />
      {/* <Resume /> */}
      {/* <Github /> */}
      <Contact />
      <Footer />
      <ScrollToTop />
    </>
  );
}

// export default function Home() {
//   return (
//     <>
//       <Navbar />

//       <main className="bg-black min-h-screen text-white pt-24">

//         <section
//           id="home"
//           className="h-screen flex items-center justify-center"
//         >
//           <h1 className="text-6xl font-bold">
//             Welcome to My Portfolio
//           </h1>
//         </section>

//       </main>
//     </>
//   );
// }
