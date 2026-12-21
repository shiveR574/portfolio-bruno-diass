import Navbartailwind from "@/src/components/Navbartailwind";
import "./page.scss";
import Image from "next/image";

const skills = [
  { name: "TailwindCSS", level: 65 },
  { name: "TypeScript", level: 60 },
  { name: "React", level: 55 },
  { name: "Next.js", level: 55 },
];

export default function Skills() {
  return (
    <>
      <Navbartailwind />
      {/*min-h-screen takes the whole page height*/}
      <div className="flex flex-col items-center w-full h-[650px] bg-linear-to-b from-gray-900 via-blue-300 via-70% to-green-500 border-b border-white/20">
        <div className="flex text-3xl mt-10 font-normal font-[Segoe_UI]">
          Framework and Libraries
        </div>
          <div className="flex w-full flex-row items-center justify-between mt-15 px-20">
            <section className="grid grid-cols-2 w-[50%]">
              
                <Image
                  src="/tailwind.png"
                  alt="TailwindCSS"
                  width={200}
                  height={200}
                />
                  <Image
                  src="/typescript.png"
                  alt="Typescript"
                  width={200}
                  height={200}
                />
                  <Image
                  src="/react.png"
                  alt="React"
                  width={200}
                  height={200}
                />
                  <Image
                  src="/nextjs.jpg"
                  alt="Next.js"
                  width={200}
                  height={200}
                />
            </section>
            <section className="flex flex-1 items-center justify-end font-[Segoe_UI]"> 
              <div className="w-full max-w-2xl rounded-md bg-white px-10 py-15 space-y-8 shadow-lg shadow-black">
                {skills.map(({ name, level }) => (
                  <div key={name}>
                    <div className="mb-2 text-xl font-bold text-blue-950">
                      <span>{name}</span>
                    </div>

                    {/* track (no overflow-hidden, so the bubble can stick out) */}
                    <div className="relative h-[15px] w-full rounded-md bg-gray-200">
                      {/* fill */}
                      <div
                        className="relative h-full rounded-md bg-green-500"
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
    </div>
  </>
  );
}