import { motion } from "motion/react";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { projects } from "../data/portfolio";
import ProjectSlideshow from "../components/ProjectSlideshow";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white">
              My <span className="text-accent">Projects</span>
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/SiddharthRai22"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all duration-300 group text-sm md:text-base"
            >
              <span>View all on GitHub</span>
              <ArrowUpRight
                size={18}
                className="group-hover:-translate-y-1 group-hover:translate-x-0.5 transition-transform"
              />
            </a>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="h-full"
            >
              <Card className="h-full pt-0 overflow-hidden border border-white/10 bg-neutral-950/80 backdrop-blur-md shadow-2xl hover:border-accent/50 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  {/* Top Image Banner */}
                  <CardContent className="px-0 relative overflow-hidden">
                    <div className="relative aspect-video overflow-hidden bg-neutral-900">
                      {project.images && project.images.length > 1 ? (
                        <ProjectSlideshow images={project.images} />
                      ) : (
                        <img
                          src={project.images?.[0] || "/my-train-1.png"}
                          alt={project.title}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-60 pointer-events-none" />
                    </div>
                  </CardContent>

                  {/* Header with Title & Description */}
                  <CardHeader className="p-4 sm:p-5 md:p-6">
                    {/* Tags Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 text-xs font-mono font-normal py-0.5 px-2"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <CardTitle className="text-xl md:text-2xl font-bold font-display text-white group-hover:text-accent transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-white/60 leading-relaxed text-sm mt-2">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                </div>

                {/* Footer Actions */}
                <CardFooter className="p-4 sm:p-5 md:p-6 pt-0 border-t border-white/5 mt-4 pt-4">
                  <div className={`grid ${project.live ? "grid-cols-2" : "grid-cols-1"} gap-2.5 w-full`}>
                    {project.live && (
                      <Button
                        asChild
                        size="sm"
                        className="bg-accent hover:bg-accent/90 text-white text-xs sm:text-sm font-medium w-full cursor-pointer h-9 sm:h-10 rounded-lg shadow-sm"
                      >
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap px-2"
                        >
                          <ExternalLink size={14} className="shrink-0" />
                          <span>Live Demo</span>
                        </a>
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      asChild
                      size="sm"
                      className="border-white/15 bg-white/5 hover:bg-white/10 hover:text-white text-white/85 text-xs sm:text-sm font-medium w-full cursor-pointer h-9 sm:h-10 rounded-lg"
                    >
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap px-2"
                      >
                        <Github size={14} className="shrink-0" />
                        <span>Source Code</span>
                      </a>
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

