import AboutComponent from "@/components/home/AboutComponent";
import CategoriesComponent from "@/components/home/CategoriesComponent";
import LandingComponent from "@/components/home/LandingComponent";
import ProjectsComponent from "@/components/home/ProjectsComponent";
import ServicesComponent from "@/components/home/ServicesComponent";
export default function Home() {
  return (
    <div className=" min-h-dvh pt-20">
      <LandingComponent />
      <AboutComponent />
      <ServicesComponent />
      <ProjectsComponent />
    </div>
  );
}
