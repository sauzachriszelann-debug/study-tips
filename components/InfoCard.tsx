type InfoCardProps = {
    title: string;
    description: string;
    icon?: string;
};

export default function InfoCard({ title, description, icon }: InfoCardProps) {
    return (
        <div className="card">
            <h3>
                {icon && <span className="icon">{icon}</span>}
                {title}
            </h3>
            <p>{description}</p>
        </div>
    );
}