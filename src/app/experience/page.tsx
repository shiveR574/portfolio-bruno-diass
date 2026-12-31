import Navbartailwind from "@/src/components/Navbartailwind";
import "./page.scss";
import Footertailwind from "@/src/components/Footertailwind";
import ExperienceItem from "@/src/components/ExperienceItem";

const projects = [
  {
    date: "2024 - Present",
    title: "Frontend Developer",
    place: "Company name",
    details: ["Built pages with React and Next.js", "Worked with REST APIs"],
  },
  {
    date: "2023 - 2024",
    title: "Junior Developer",
    place: "Company name",
    details: ["Fixed bugs and built small features", "Used Git and GitHub daily"],
  },
];

const education = [
  {
    date: "2021 - 2024",
    title: "Course or Degree name",
    place: "School name",
    details: ["Learned HTML, CSS and JavaScript", "Final project: ..."],
  },
];

export default function Experience(){
    return (
        <>
            <Navbartailwind/>
            <div className="flex flex-col w-full min-h-screen bg-linear-to-b from-slate-950 to to-slate-800 border-b border-white/30">
                <div className="text-6xl font-mono font-bold flex flex-col mt-25 ml-30 bg-linear-to-r from-green-300 to-blue-300 bg-clip-text text-transparent">
                    <span>Experience throughout</span>
                    <span className="ml-60">Projects/University</span>
                </div>
                 <section className="w-full mx-auto grid mt-10 max-w-6xl grid-cols-1 gap-10 md:grid-cols-2">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-white">Projects</h2>
                        {projects.map((item) => (
                        <ExperienceItem key={item.title + item.date} {...item} />
                        ))}
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-white">Education</h2>
                        {education.map((item) => (
                        <ExperienceItem key={item.title + item.date} {...item} />
                        ))}
                    </div>
                </section>
            </div>
            <Footertailwind />
        </>
    )
}