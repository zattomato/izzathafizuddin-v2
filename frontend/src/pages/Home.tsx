import {Box} from "@mui/joy";
import IzzatHafizuddin from "../components/IzzatHafizuddin.tsx";
import AboutMe from "../components/AboutMe.tsx";
import Experience from "../components/Experience.tsx";
import Competitions from "../components/Competitions.tsx";
import FadeIn from "../components/FadeIn.tsx";

export default function Home() {
    return (
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
            <Box sx={{width: '80%', maxWidth: 600}}>
                <FadeIn transitionDuration={600}>
                    <IzzatHafizuddin/>
                </FadeIn>
                <br/>
                <FadeIn delay={900} transitionDuration={1200}>
                    <AboutMe/>
                </FadeIn>
                <br/>
                <FadeIn delay={1500} transitionDuration={1800}>
                    <Experience/>
                </FadeIn>
                <br/>
                <FadeIn delay={1550} transitionDuration={1850}>
                    <section aria-labelledby="senjabrew">
                        <h2 id="senjabrew">Senjabrew</h2>
                        <strong>Co-Founder</strong> · May 2026 – Present
                        <p style={{color: 'gray'}}>
                            We bootstrapped Senjabrew. I manage the café’s finances
                            and built our point-of-sale and operations system from scratch.
                            Our team uses it to manage orders, track inventory, scan receipts and
                            generate monthly profit and loss reports. I also implemented Tap to Pay
                            so we can accept contactless payments on iPhone and Android.
                        </p>
                    </section>
                </FadeIn>
                <br/>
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
