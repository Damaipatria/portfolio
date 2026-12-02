"use client";

import { Project } from "./types";
import { ProjectTechTag } from "./project-tech-tag";
import { ExternalLink, Eye } from "lucide-react";
import { ProjectSkeleton } from "./project-skeleton";
import Image from "next/image";

export interface ProjectCardProps {
  data: Project;
  onOpenModal: (project: Project) => void;
}

export function ProjectCard({ data, onOpenModal }: ProjectCardProps) {
  return (
    <div className="basis-72 border rounded-xs overflow-hidden transition-all duration-400 group hover:shadow-solid-sm">
      <div className="relative h-56 overflow-hidden">
        {!data?.confidential ? (
          <>
            <figure className="relative w-full h-64">
              <Image 
                fill
                src={data?.image} 
                alt={data?.title} 
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                loading="eager"
                className="w-full h-full object-cover object-top transition-all duration-400 group-hover:scale-105" 
              />
            </figure>
            <div className="lg:block hidden absolute inset-0 bg-black/60  opacity-0 group-hover:opacity-100 transition-opacity duration-400">
              <div className="flex items-center justify-center h-full">
                <button
                  className="flex items-center gap-1 py-1.5 px-3 text-sm text-white border border-white rounded-sm cursor-pointer hover:bg-gray-900 hover:text-white active:bg-gray-950"
                  onClick={() => window.open(data?.demoUrl, "_blank")}
                >
                  <ExternalLink size={16} />
                  <p className="font-bold">Kunjungi</p>
                </button>
              </div>
            </div>
          </>
        ) : (
          <div data-testid="project-card-skeleton-type-card">
            <ProjectSkeleton type="card" />
          </div>
        )}
        <div className="absolute bottom-0 w-full py-1 px-2 bg-black/50 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <div className={`${data.status === "Production" ? "bg-green-400" : data.status === "Development" ? "bg-yellow-500" : ""} size-1.75 outline outline-white rounded-full`} />
            <p className="pt-0.5 text-xs text-gray-50 font-bold">{data.status}</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col h-[calc(100%-14rem)] md:px-3 p-2">
        <h2 className="text-base font-bold font-nunito">{data?.title}</h2>
        <p className="mt-1 text-sm text-gray-600 text-justify">{data?.description}</p>
        <div className="mt-1 mb-2">
          {data?.technologies?.slice(0, 3)?.map((tech, index) => (
            <ProjectTechTag key={index} tech={tech} />
          ))}
        </div>
        <div className="flex justify-between items-center mt-auto pt-2 px-0 border-t border-gray-400">
          <div>
            {!data?.confidential ? (
              <button
                className="lg:hidden flex items-center gap-1 py-1.5 px-3 text-sm text-gray-600 border rounded-sm cursor-pointer hover:bg-gray-800 hover:text-white active:bg-gray-950"
                onClick={() => window.open(data?.demoUrl, "_blank")}
              >
                <ExternalLink size={16} />
                <p className="font-bold">Kunjungi</p>
              </button>
            ) : null}
          </div>
          <button
            className="flex items-center gap-1 py-1.5 px-3 text-sm text-gray-600 border rounded-sm cursor-pointer hover:bg-gray-800 hover:text-white active:bg-gray-950"
            onClick={() => onOpenModal(data)}
          >
            <Eye size={16} />
            <p className="font-bold">Detail</p>
          </button>
        </div>
      </div>
    </div>
  )
}