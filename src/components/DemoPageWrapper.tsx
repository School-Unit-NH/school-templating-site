export default function DemoPageWrapper({ children, demoNumber }: { children: React.ReactNode[], demoNumber: number }) {
    return (
        <>
            {children.at(demoNumber)}
        </>
    );
}