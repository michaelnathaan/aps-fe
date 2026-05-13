function FacilitiesContent({ children }: { children: React.ReactNode }) {
    return (
        <main className="flex-1 p-4 lg:p-6">{children}</main>
    );
}

export default function FacilitiesLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
        {children}
        </>
        
    );
}