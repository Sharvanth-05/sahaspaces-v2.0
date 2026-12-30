import AboutComponent from "@/components/home/AboutComponent";
import CategoriesComponent from "@/components/home/CategoriesComponent";
import LandingComponent from "@/components/home/LandingComponent";
import ProjectsComponent from "@/components/home/ProjectsComponent";
import ServicesComponent from "@/components/home/ServicesComponent";
export default function Home() {
  return (
    <div className="min-h-dvh">
      <LandingComponent />
      <section id="about">
        <AboutComponent />
      </section>
      <section id="services">
        <ServicesComponent />
      </section>
      <section id="projects">
        <ProjectsComponent />
      </section>
      <section id="categories">
        <CategoriesComponent />
      </section>
    </div>
  );
}
