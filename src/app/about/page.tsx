import Navbartailwind from "@/src/components/Navbartailwind";
import "./page.scss";

export default function About(){
    return (
        <>
            <Navbartailwind/>
            <div className="about-container">
                <h1 className="about-title">About Page</h1>
            </div>
        </>
    )
}