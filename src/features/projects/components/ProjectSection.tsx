import { Github, TvMinimalPlay } from "lucide-react";
import { Link } from "react-router";
import type { Project } from "@/features/projects/types/projects";
import { useLanguage } from "@/shared/i18n/useLanguage";


const ProjectSection = ({ project }: { project: Project }) => {
  const { lang } = useLanguage();
  const label = lang === "id" ? "Proyek" : "Project";

  return (
    <>
      {project.id % 2 === 0 ? (
        // Desktop View
        <div className="">
          <div className="hidden text-[#EDF0F7] md:flex mt-25 relative">
            <div className="flex flex-col gap-1 pt-5 items-end w-full py-10">
              <h3 className="font-semibold text-[#7E62F3]">
                {label} 0{project.id}
              </h3>
              <h2 className="text-3xl font-bold">{project.name}</h2>
              <div className="md:max-w-[500px] md:w-[500px] z-10 py-5 px-4 mt-3 rounded-[5px] bg-[#EDF0F7]/10 backdrop-blur-lg shadow-lg border-r-4 border-r-[#7E62F3] ">
                <p className="line-clamp-5 leading-relaxed min-h-[100px]">
                  {project.description[lang]}
                </p>
              </div>
              <p className="md:max-w-[430px]">
                {project.technologies.map((tech) => ` [${tech}]`)}
              </p>
              <div className="flex gap-3 mt-2 ">
                <a href={project.github} target="_blank">
                  <Github />
                </a>
                <a href={project.liveDemo} target="_blank">
                  <TvMinimalPlay />
                </a>
              </div>
            </div>

            <Link to={`/projects/${project.id}`}>
              <img
                src={project.image}
                srcSet={project.imageSrcSet}
                sizes="761px"
                width={project.imageWidth}
                height={project.imageHeight}
                loading="lazy"
                decoding="async"
                alt={project.name}
                className="md:max-w-[761px] absolute left-0 cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
              />
            </Link>
          </div>

          {/* Mobile View */}
          <div className="md:hidden text-[#EDF0F7] mt-10 group">
            <div className="relative overflow-hidden rounded-lg">
              <Link to={`/projects/${project.id}`}>
                <img
                  src={project.image}
                srcSet={project.imageSrcSet}
                sizes="100vw"
                width={project.imageWidth}
                height={project.imageHeight}
                loading="lazy"
                decoding="async"
                  alt={project.name}
                  className="w-full h-auto"
                />
              </Link>

              {/* Glass overlay */}
              <div className="absolute inset-0 bg-[#141414]/80 backdrop-blur-md group-active:opacity-0 transition-opacity duration-300 flex flex-col justify-end p-6 pointer-events-none">
                <h3 className="font-semibold text-[#7E62F3]">
                  {label} 0{project.id}
                </h3>
                <h2 className="text-2xl font-bold">{project.name}</h2>
                <p className="text-sm line-clamp-2 leading-relaxed">
                  {project.description[lang]}
                </p>
                {/* <p className="text-xs">
                  {project.technologies.map((tech) => ` [${tech}]`)}
                </p> */}
                <div className="flex gap-3 mt-2 pointer-events-auto">
                  <a href={project.github} target="_blank">
                    <Github size={20} />
                  </a>
                  <a href={project.liveDemo} target="_blank">
                    <TvMinimalPlay size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="">
          <div className="hidden text-[#EDF0F7] md:flex mt-25 relative">
            <div className="flex flex-col gap-1 pt-5 w-full py-10 ">
              <h3 className="font-semibold text-[#7E62F3]">
                {label} 0{project.id}
              </h3>
              <h2 className="text-3xl font-bold">{project.name}</h2>
              <div className="md:max-w-[500px] md:w-[500px] z-10 py-5 px-4 mt-3 rounded-[5px] bg-[#EDF0F7]/10 backdrop-blur-lg shadow-lg border-l-4 border-l-[#7E62F3] ">
                <p className="line-clamp-5 leading-relaxed min-h-[100px]">
                  {project.description[lang]}
                </p>
              </div>
              <p className="max-w-[430px]">
                {project.technologies.map((tech) => ` [${tech}]`)}
              </p>
              <div className="flex gap-3 mt-2 ">
                <a href={project.github} target="_blank">
                  <Github size={20} />
                </a>
                <a href={project.liveDemo} target="_blank">
                  <TvMinimalPlay size={20} />
                </a>
              </div>
            </div>

            <Link to={`/projects/${project.id}`}>
              <img
                src={project.image}
                srcSet={project.imageSrcSet}
                sizes="761px"
                width={project.imageWidth}
                height={project.imageHeight}
                loading="lazy"
                decoding="async"
                alt={project.name}
                className=" md:max-w-[761px] absolute right-0 cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
              />
            </Link>
          </div>

          {/* Mobile View */}
          <div className="md:hidden text-[#EDF0F7] mt-10 group">
            <div className="relative overflow-hidden rounded-lg">
              <Link to={`/projects/${project.id}`}>
                <img
                  src={project.image}
                srcSet={project.imageSrcSet}
                sizes="100vw"
                width={project.imageWidth}
                height={project.imageHeight}
                loading="lazy"
                decoding="async"
                  alt={project.name}
                  className="w-full h-auto"
                />
              </Link>

              {/* Glass overlay */}
              <div className="absolute inset-0 bg-[#141414]/80 backdrop-blur-md group-active:opacity-0 transition-opacity duration-300 flex flex-col justify-end p-6 pointer-events-none">
                <h3 className="font-semibold text-[#7E62F3]">
                  {label} 0{project.id}
                </h3>
                <h2 className="text-2xl font-bold">{project.name}</h2>
                <p className="text-sm line-clamp-2 leading-relaxed">
                  {project.description[lang]}
                </p>
                {/* <p className="text-xs">
                  {project.technologies.map((tech) => ` [${tech}]`)}
                </p> */}
                <div className="flex gap-3 mt-2 pointer-events-auto">
                  <a href={project.github} target="_blank">
                    <Github size={20} />
                  </a>
                  <a href={project.liveDemo} target="_blank">
                    <TvMinimalPlay size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectSection;
