import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { WordsPullUpMultiStyle } from "./WordsPullUpMultiStyle";
import { ArrowRight, Check } from "lucide-react";

export function Features() {
  const cards = [
    { type: "video", title: "Your creative canvas.", video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4" },
    { type: "content", title: "Project Storyboard.", number: "01", icon: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85", items: ["Real-time collaboration", "Custom storyboard layouts", "Version control", "Asset management"] },
    { type: "content", title: "Smart Critiques.", number: "02", icon: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85", items: ["AI-powered analysis", "Creative note annotations", "Seamless tool integrations"] },
    { type: "content", title: "Immersion Capsule.", number: "03", icon: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85", items: ["Notification silencing", "Ambient soundscapes", "Schedule synchronization"] },
  ];

  return (
    <section className="bg-black py-20 px-6 min-h-screen bg-noise">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
            <WordsPullUpMultiStyle segments={[{text: "Studio-grade workflows for visionary creators.", className: "text-[#E1E0CC] text-3xl md:text-4xl mb-4"}, {text: "Built for pure vision. Powered by art.", className: "text-gray-500 text-3xl md:text-4xl"}]} />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card, i) => (
            <FeatureCard key={i} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ card, index }: { card: any, index: number }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#212121] rounded-3xl p-6 lg:h-[480px] flex flex-col justify-between overflow-hidden relative"
        >
            {card.type === 'video' ? (
                <video className="absolute inset-0 w-full h-full object-cover" src={card.video} autoPlay loop muted playsInline />
            ) : (
                <>
                    <img src={card.icon} alt="" className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg" />
                    <div className="mt-6">
                        <div className="text-gray-500 text-sm">{card.number}</div>
                        <div className="text-[#E1E0CC] text-2xl font-medium">{card.title}</div>
                        <ul className="mt-4 space-y-2">
                            {card.items.map((item: string, j: number) => (
                                <li key={j} className="flex items-center gap-2 text-gray-400 text-sm">
                                    <Check className="w-4 h-4 text-[#DEDBC8]" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <a href="#" className="text-[#E1E0CC] flex items-center gap-2 text-sm mt-6">
                        Learn more <ArrowRight className="w-4 h-4 -rotate-45" />
                    </a>
                </>
            )}
        </motion.div>
    )
}
