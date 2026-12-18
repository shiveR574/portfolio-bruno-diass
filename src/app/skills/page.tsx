import Navbartailwind from "@/src/components/Navbartailwind";
import "./page.scss";

const skills = [
  { name: "HTML", level: 70 },
  { name: "TailwindCSS", level: 65 },
  { name: "JavaScript", level: 50 },
  { name: "React", level: 50 },
  { name: "Next.js", level: 50 },
];

export default function Skills() {
  return (
    <>
      <Navbartailwind />

      <section className="flex min-h-screen items-center justify-end px-10 bg-linear-to-b from-gray-900 to-green-500 font-[Segoe_UI]">
        <div className="w-full max-w-2xl rounded-md bg-white px-6 py-8 shadow-lg shadow-black">
          {skills.map(({ name, level }) => (
            <div key={name} className="my-10">
              <div className="mb-2 text-lg font-normal text-green-950">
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
    </>
  );
}