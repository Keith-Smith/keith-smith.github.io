import { Check, Code, Cpu, LineChart } from "lucide-react";

export default function Services() {
    const services = [
        {
            title: "Full Stack Development",
            description: "End-to-end web application development using Next.js, React, and Python.",
            price: "From $5k",
            features: ["Custom Architecture", "Responsive Design", "API Integration", "Deployment Pipeline"],
            icon: Code,
        },
        {
            title: "Local AI Integration",
            description: "Deploy and optimize Large Language Models on your own hardware.",
            price: "From $3k",
            features: ["LLM Selection", "Hardware Optimization", "API Wrapper Construction", "Security Hardening"],
            icon: Cpu,
        },
        {
            title: "Technical Consulting",
            description: "Strategic advice on tech stack selection, scalability, and AI adoption.",
            price: "$200/hr",
            features: ["Code Audits", "Performance Tuning", "Team Training", "Roadmap Planning"],
            icon: LineChart,
        },
    ];

    return (
        <div className="min-h-screen pt-24 pb-16 px-6 max-w-6xl mx-auto">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Services</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Professional development and consulting services tailored to your needs.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {services.map((service, index) => (
                    <div
                        key={index}
                        className="relative group p-8 rounded-3xl border border-border bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                        <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                            <service.icon className="w-6 h-6" />
                        </div>

                        <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                        <p className="text-muted-foreground mb-6 h-12">{service.description}</p>

                        <div className="text-3xl font-bold tracking-tight mb-8">
                            {service.price}
                        </div>

                        <ul className="space-y-3 mb-8">
                            {service.features.map((feature, i) => (
                                <li key={i} className="flex items-center text-sm text-muted-foreground">
                                    <Check className="w-4 h-4 mr-3 text-primary" />
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <button className="w-full py-3 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground font-medium transition-colors border border-border/50">
                            Get Started
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
