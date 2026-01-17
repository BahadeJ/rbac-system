import { Button } from '@/components/ui/button';

interface PrintableReportProps {
    title: string;
    subtitle: string;
    children: React.ReactNode;
}

export function PrintableReport({
    title,
    subtitle,
    children,
}: PrintableReportProps) {
    const today = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="flex h-full flex-1 flex-col gap-6 p-4">
            <div className="flex items-center justify-between rounded-xl border border-[#18181b] bg-[#09090b] p-6 print:hidden">
                <div>
                    <h1 className="text-2xl font-bold text-white">{title}</h1>
                    <p className="text-sm text-zinc-400">{subtitle}</p>
                </div>
                <Button
                    onClick={handlePrint}
                    className="bg-blue-600 text-white hover:bg-blue-700"
                >
                    Download / Print PDF
                </Button>
            </div>

            <div id="printable-area">
                <div className="mb-8 hidden pt-8 text-center print:block">
                    <h1 className="mb-2 text-3xl font-extrabold tracking-widest text-black uppercase">
                        Waitrix Banking
                    </h1>
                    <h2 className="inline-block border-b-2 border-gray-800 pb-1 text-xl font-semibold text-gray-800">
                        {title}
                    </h2>
                    <p className="mt-4 text-sm text-gray-500 italic">
                        Generated on: {today}
                    </p>
                </div>

                <div className="print:block print:w-full">{children}</div>
            </div>

            <style>{`
                @media print {
                    @page { margin: 1cm; size: A4 portrait; }
                    
                    /* 1. Hide the entire body */
                    body {
                        visibility: hidden;
                    }

                    /* 2. Make ONLY our printable area visible */
                    #printable-area {
                        visibility: visible;
                        position: fixed; /* 👈 This is the key fix! Breaks out of sidebar layout */
                        left: 0;
                        top: 0;
                        width: 100vw;
                        height: 100vh;
                        margin: 0;
                        padding: 20px;
                        background-color: white !important;
                        color: black !important;
                        z-index: 9999;
                        overflow: visible;
                        font-family: "Times New Roman", Times, serif; /* Professional Font */
                    }

                    /* 3. Ensure children inside are visible */
                    #printable-area * {
                        visibility: visible;
                    }

                    /* 4. Formatting Fixes for Print */
                    .grid { display: block !important; } /* Stack grids vertically */
                    .rounded-xl { border-radius: 0 !important; border: none !important; }
                    .bg-\\[\\#09090b\\] { background-color: transparent !important; }
                    .text-white { color: black !important; }
                    .text-zinc-400, .text-zinc-500 { color: #555 !important; }
                    .text-green-400 { color: #166534 !important; font-weight: bold; } /* Darker green for white paper */
                    .text-blue-400 { color: #1e40af !important; font-weight: bold; } /* Darker blue */
                    
                    /* 5. Professional Table Styling */
                    table { width: 100%; border-collapse: collapse; margin-top: 10px; margin-bottom: 20px; }
                    th, td { border: 1px solid #000; padding: 8px; text-align: left; font-size: 11pt; }
                    th { background-color: #f3f4f6 !important; font-weight: bold; text-transform: uppercase; }
                    td.text-right, th.text-right { text-align: right; }
                    td.text-center, th.text-center { text-align: center; }
                    tr { break-inside: avoid; } /* Prevent rows splitting across pages */
                }
            `}</style>
        </div>
    );
}
