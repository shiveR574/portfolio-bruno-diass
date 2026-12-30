import Navbartailwind from "@/src/components/Navbartailwind";
import "./page.scss";
import Footertailwind from "@/src/components/Footertailwind";

export default function Experience(){
    return (
        <>
            <Navbartailwind/>
            <div className="flex w-full min-h-screen bg-linear-to-b from-slate-950 to to-slate-800 border-b border-white/30">
                <div className="text-6xl font-mono font-bold mt-40 ml-30 bg-linear-to-r from-green-300 to-blue-300 bg-clip-text text-transparent">
                    Work and University Experience
                </div>
            </div>
            <Footertailwind />
        </>
    )
}