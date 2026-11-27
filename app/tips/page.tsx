import InfoCard from "../../components/InfoCard";

const tips = [
    { icon: "🗓️", title: "Make a Schedule", description: "Plan study blocks for each subject during the week." },
    { icon: "⏱️", title: "Pomodoro Technique", description: "Study 25 minutes, then take a 5-minute break." },
    { icon: "🧠", title: "Active Recall", description: "Test yourself instead of just rereading notes." },
    { icon: "🗣️", title: "Teach Someone", description: "Explaining a topic out loud shows what you don't know yet." },
    { icon: "😴", title: "Sleep Well", description: "Your brain stores what you learned while you sleep." },
    { icon: "📝", title: "Take Good Notes", description: "Summarize in your own words and review within 24 hours." },
];

export default function TipsPage() {
    return (
        <div>
            <h2>Study Tips</h2>
            <p className="subtitle">Practical habits you can start using today.</p>
            <div className="grid">
                {tips.map((tip) => (
                    <InfoCard
                        key={tip.title}
                        icon={tip.icon}
                        title={tip.title}
                        description={tip.description}
                    />
                ))}
            </div>
        </div>
    );
}