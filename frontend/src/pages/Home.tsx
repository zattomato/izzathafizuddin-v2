import {Box} from "@mui/joy";
import IzzatHafizuddin from "../components/IzzatHafizuddin.tsx";
import AboutMe from "../components/AboutMe.tsx";
import Experience from "../components/Experience.tsx";
import Hobbies from "../components/Hobbies.tsx";
import Competitions from "../components/Competitions.tsx";
import FadeIn from "../components/FadeIn.tsx";

export default function Home() {
    return (
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
            <Box sx={{width: '80%', maxWidth: 600}}>
                <FadeIn transitionDuration={600}>
                    <IzzatHafizuddin/>
                </FadeIn>
                <Box sx={{height: 24}} />
                <FadeIn delay={900} transitionDuration={1200}>
                    <AboutMe/>
                </FadeIn>
                <Box sx={{height: 32}} />
                <FadeIn delay={1500} transitionDuration={1800}>
                    <Experience/>
                </FadeIn>
                <Box sx={{height: 32}} />
                <FadeIn delay={1550} transitionDuration={1850}>
                    <Hobbies/>
                </FadeIn>
                <Box sx={{height: 32}} />
                <FadeIn delay={1600} transitionDuration={1900}>
                    <Competitions/>
                </FadeIn>
                <FadeIn delay={1700} transitionDuration={2000}>
                    <hr style={{color: 'lightgray'}}/>
                    <br/>
                </FadeIn>
            </Box>
        </div>
    )
}
