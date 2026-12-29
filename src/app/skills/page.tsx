import Navbartailwind from "@/src/components/Navbartailwind";
import "./page.scss";
import Image from "next/image";
import Footertailwind from "@/src/components/Footertailwind";

const skills = [
  { name: "TailwindCSS", level: 65 },
  { name: "TypeScript", level: 60 },
  { name: "React", level: 55 },
  { name: "Next.js", level: 55 },
];

const abilities = [
  {
    title: "Web Design",
    description:
      "Designing clean, responsive interfaces that look good on any screen.",
    image: "/webdesign1.png",
  },
    {
    title: "Building Websites",
    description:
      "Developing fast, complete websites with React, Next.js and Tailwind CSS.",
    image: "/buildingwebsites.png",
  },
  {
    title: "Responsive Design",
    description:
      "Making every page work and look good on phones, tablets and desktops.",
    image: "/responsivedesign.png",
  },
  {
    title: "Working with APIs",
    description:
      "Fetching and handling data from external services using REST and fetch.",
    image: "/workingapis.png",
  },
  {
    title: "Reusable Components",
    description:
      "Building small, reusable React components to keep code clean and easy to maintain.",
    image: "/reusablecompos.png",
  },
  {
    title: "Type-Safe Code",
    description:
      "Using TypeScript to catch bugs early and write more reliable, readable code.",
    image: "/typesafecode.png",
  },
];
export default function Skills() {
  return (
    <>
      <Navbartailwind />
      {/*min-h-screen takes the whole page height*/}
      <div className="flex flex-col items-center w-full min-h-screen bg-linear-to-b from-gray-850 via-purple-800 to-indigo-500 border-b border-white/50">
        <div className="flex text-5xl mt-18 font-medium font-mono">
          Frameworks and Libraries
        </div>
          <div className="flex w-full flex-row items-center h-[700px]">
            <section className="flex flex-1 items-center justify-center">
              <div className="grid grid-cols-2 gap-3 max-w-md cursor-pointer ml-60">
                {[
                  { src: "/react.png", alt: "React" },
                  { src: "/tailwind.png", alt: "TailwindCSS" },
                  { src: "/typescript.png", alt: "TypeScript" },
                  { src: "/nextjs.jpg", alt: "Next.js" },
                ].map(({ src, alt }) => (
                  <div
                    key={alt}
                    className="aspect-square flex items-center px-4 py-4 justify-center rounded-xl border border-white/30 bg-white/40 backdrop-blur-md shadow-lg shadow-black/30 transition-transform duration-200 hover:scale-105"
                  >
                    <Image
                      src={src}
                      alt={alt}
                      width={200}
                      height={200}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </section>
            <section className="flex flex-1 items-center justify-center font-[Segoe_UI]"> 
              <div className="w-full max-w-xl rounded-md bg-white/80 px-10 py-15 space-y-8 shadow-lg shadow-black mr-30">
                {skills.map(({ name, level }) => (
                  <div key={name}>
                    <div className="mb-2 text-xl font-bold text-blue-950">
                      <span>{name}</span>
                    </div>

                    {/* track (no overflow-hidden, so the bubble can stick out) */}
                    <div className="relative h-[15px] w-full rounded-md bg-gray-200">
                      {/* fill */}
                      <div
                        className="relative h-full rounded-md bg-green-400"
                        style={{ width: `${level}%` }}
                      >
                        {/* bubble */}
                        <span className="absolute -top-9 right-0 translate-x-1/2 rounded bg-gray-900 px-2 py-1 text-sm text-white">
                          {level}%
                          {/* arrow */}
                          <span className="absolute left-1/2 top-full -mt-1 h-2 w-2 -translate-x-1/2 rotate-45 bg-gray-900" />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
          <div className="mx-auto mt-2 mb-10 h-0.5 w-[50%] rounded-full bg-white/50" />
          <div className="flex text-5xl mt-18 font-medium font-mono">
            Personal Skills
          </div>
            {/* <div className="relative isolate overflow-hidden w-[70%] min-h-[650px] rounded-xl bg-white/95 mb-25 shadow-lg shadow-black mt-15">
            <Image src="/background.png" alt="Background" fill unoptimized className="object-cover object-[50%_70%] opacity-100" /> */}

              <section className="relative grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 mb-5 px-75 py-15">
                {abilities.map(({title, description, image}) => (
                  <article key={title} className="flex flex-col items-center gap-4 rounded-xl border border-white/30 bg-white/30 p-6 text-center
                   text-blue-950 shadow-lg shadow-black/30 backdrop-blur-md transition-transform duration-300 hover:scale-98 cursor-pointer">
                    <Image
                      src={image}
                      alt={title}
                      width={120}
                      height={120}
                      unoptimized
                      className="w-33 h-33 object-contain"
                    />
                    <h3 className="text-xl font-bold">{title}</h3>
                    <p className="text-md font-bold leading-relaxed text-white/80">{description}</p>
                  </article>
                ))}
              </section>
        </div>
          {/* </div> */}
    <Footertailwind />
  </>
  );
}